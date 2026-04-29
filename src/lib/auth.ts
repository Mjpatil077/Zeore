import "server-only";

import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { ObjectId, type OptionalId } from "mongodb";
import { getDatabase } from "@/lib/mongodb";

const SESSION_COOKIE = "zeore_session";
const SESSION_DURATION_SECONDS = 60 * 60 * 24 * 7;

export type SessionUser = {
  id: string;
  email: string;
  fullName: string;
};

type UserDocument = {
  _id: ObjectId;
  email: string;
  fullName: string;
  passwordHash: string;
  createdAt: Date;
};

type SessionPayload = {
  userId: string;
};

function getAuthSecret() {
  const secret = process.env.AUTH_SECRET;

  if (!secret) {
    throw new Error("Missing AUTH_SECRET environment variable.");
  }

  return secret;
}

function getUsersCollection() {
  return getDatabase().then((db) => db.collection<OptionalId<UserDocument>>("users"));
}

function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

export function sanitizeUser(user: UserDocument): SessionUser {
  return {
    id: user._id.toString(),
    email: user.email,
    fullName: user.fullName,
  };
}

export async function ensureUserIndexes() {
  const users = await getUsersCollection();
  await users.createIndex({ email: 1 }, { unique: true });
}

export async function findUserByEmail(email: string) {
  const users = await getUsersCollection();
  return users.findOne({ email: normalizeEmail(email) });
}

export async function findUserById(userId: string) {
  if (!ObjectId.isValid(userId)) {
    return null;
  }

  const users = await getUsersCollection();
  return users.findOne({ _id: new ObjectId(userId) });
}

export async function createUser(input: {
  email: string;
  fullName: string;
  password: string;
}) {
  const users = await getUsersCollection();
  const passwordHash = await bcrypt.hash(input.password, 10);
  const doc: Omit<UserDocument, "_id"> = {
    email: normalizeEmail(input.email),
    fullName: input.fullName.trim(),
    passwordHash,
    createdAt: new Date(),
  };

  const result = await users.insertOne(doc);
  return {
    _id: result.insertedId,
    ...doc,
  };
}

export async function verifyUserCredentials(email: string, password: string) {
  const user = await findUserByEmail(email);

  if (!user) {
    return null;
  }

  const passwordMatches = await bcrypt.compare(password, user.passwordHash);
  return passwordMatches ? user : null;
}

export function createSessionToken(userId: string) {
  return jwt.sign({ userId }, getAuthSecret(), {
    expiresIn: SESSION_DURATION_SECONDS,
  });
}

export function verifySessionToken(token: string) {
  try {
    return jwt.verify(token, getAuthSecret()) as SessionPayload;
  } catch {
    return null;
  }
}

export async function setSessionCookie(userId: string) {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, createSessionToken(userId), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_DURATION_SECONDS,
  });
}

export async function clearSessionCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}

export async function getSessionUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;

  if (!token) {
    return null;
  }

  const payload = verifySessionToken(token);
  if (!payload?.userId) {
    return null;
  }

  const user = await findUserById(payload.userId);
  return user ? sanitizeUser(user) : null;
}

import { Suspense } from "react";
import { SignupPageView } from "@/components/signup-page-view";

export default function SignupPage() {
  return (
    <Suspense fallback={<div className="page-shell py-8" />}>
      <SignupPageView />
    </Suspense>
  );
}

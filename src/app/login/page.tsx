import { Suspense } from "react";
import { LoginPageView } from "@/components/login-page-view";

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="page-shell py-8" />}>
      <LoginPageView />
    </Suspense>
  );
}

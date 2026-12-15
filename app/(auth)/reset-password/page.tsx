// app/reset-password/page.tsx
import { Suspense } from "react";
import ResetPassword from "./reset-password-from";

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={null}>
      <ResetPassword />
    </Suspense>
  );
}

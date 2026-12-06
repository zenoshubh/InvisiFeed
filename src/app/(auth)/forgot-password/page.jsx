import { redirect } from "next/navigation";
import { getCachedSession } from "@/lib/auth/session";
import ForgotPassword from "./client";
import LoadingScreen from "@/components/common/loading-screen";
import { Suspense } from "react";

export default async function ForgotPasswordPage() {
  const session = await getCachedSession();

  // If already logged in, redirect to complete-profile if pending, otherwise dashboard
  if (session?.user?.username) {
    if (session.user.isProfileCompleted === "pending") {
      redirect("/complete-profile");
    }
    redirect(`/user/${session.user.username}/generate`);
  }

  return (
    <div>
      <Suspense fallback={<LoadingScreen />}>
        <ForgotPassword />
      </Suspense>
    </div>
  );
}

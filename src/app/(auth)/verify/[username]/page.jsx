import { redirect } from "next/navigation";
import { getCachedSession } from "@/lib/auth/session";
import LoadingScreen from "@/components/common/loading-screen";
import { Suspense } from "react";
import VerifyAccount from "./client";

export default async function VerifyAccountPage() {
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
        <VerifyAccount />
      </Suspense>
    </div>
  );
}

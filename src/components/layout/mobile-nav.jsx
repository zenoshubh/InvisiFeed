"use client";
import React, { useEffect, useState } from "react";

import { usePathname, useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { motion } from "motion/react";
import {
  Home,
  BarChart2,
  Zap,
  Star,
  MessageCircle,
  Book,
  Check,
  Gem,
  Mail,
} from "lucide-react";
import LoadingScreen from "@/components/common/loading-screen";
import { MdMoney } from "react-icons/md";
import Link from "next/link";

function MobileNav() {
  const { data: session } = useSession();
  const business = session?.user;
  const pathname = usePathname();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  // const handleNavigation = (route) => {
  //   const [path, hash] = route.split("#");
  //   router.push(route);

  //   // Wait for the next tick to ensure the page has loaded
  //   setTimeout(() => {
  //     if (hash) {
  //       const element = document.getElementById(hash);
  //       if (element) {
  //         element.scrollIntoView({ behavior: "smooth" });
  //       }
  //     }
  //   }, 100);
  // };
  const handleNavigation = (route) => {
    if (route === pathname) {
      // Same route, no loading screen
      return;
    }
    setLoading(true);
    router.push(route);
  };

  useEffect(() => {
    return () => {
      setLoading(false);
    };
  }, [pathname]);

  // if (loading) {
  //   return <LoadingScreen />;
  // }
  return (
    <>
      {loading && <LoadingScreen />}

      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-[#0A0A0A] border-t border-yellow-400/10 z-1000">
        <div className="flex items-center justify-around py-3 px-4">
          {pathname === "/" ||
          pathname === "/purpose" ||
          pathname === "/guide" ||
          pathname === "/privacy-policy" ||
          pathname === "/terms-of-service" ? (
            <>
              <div
                onClick={() => handleNavigation("/")}
                className="flex flex-col items-center gap-1"
              >
                <Home
                  className={`h-6 w-6 text-gray-300 hover:text-yellow-400`}
                />
                <span className={`text-xs text-gray-300 hover:text-yellow-400`}>
                  Home
                </span>
              </div>
              <div
                onClick={() => handleNavigation("/purpose")}
                className="flex flex-col items-center gap-1"
              >
                <BarChart2 className="h-6 w-6 text-gray-300 hover:text-yellow-400" />
                <span className="text-xs text-gray-300 hover:text-yellow-400">
                  Purpose
                </span>
              </div>
              <div
                onClick={() => handleNavigation("/pricing")}
                className="flex flex-col items-center gap-1"
              >
                <Gem className="h-6 w-6 text-gray-300 hover:text-yellow-400" />
                <span className="text-xs text-gray-300 hover:text-yellow-400">
                  Pricing
                </span>
              </div>
              <div
                onClick={() => handleNavigation("/guide")}
                className="flex flex-col items-center gap-1"
              >
                <Book className="h-6 w-6 text-gray-300 hover:text-yellow-400" />
                <span className="text-xs text-gray-300 hover:text-yellow-400">
                  Guide
                </span>
              </div>
              <div
                className="flex flex-col items-center gap-1"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <Mail className="h-6 w-6 text-gray-300 hover:text-yellow-400" />
                <span className="text-xs text-gray-300 hover:text-yellow-400">
                  Contact
                </span>
              </div>
            </>
          ) : business ? (
            <>
              <Link
                href={`/user/${business?.username}/generate`}
                onClick={() =>
                  handleNavigation(`/user/${business?.username}/generate`)
                }
                className={`flex flex-col items-center gap-1 ${
                  pathname.startsWith(`/user/${business?.username}/generate`)
                    ? "text-yellow-400 font-semibold"
                    : "text-gray-300 hover:text-yellow-400"
                }`}
              >
                <Zap className="h-6 w-6" />
                <span className="text-xs">Generate</span>
              </Link>
              <Link
                href={`/user/${business?.username}/dashboard`}
                onClick={() =>
                  handleNavigation(`/user/${business?.username}/dashboard`)
                }
                className={`flex flex-col items-center gap-1 ${
                  pathname.startsWith(`/user/${business?.username}/dashboard`)
                    ? "text-yellow-400 font-semibold"
                    : "text-gray-300 hover:text-yellow-400"
                }`}
              >
                <BarChart2 className="h-6 w-6" />
                <span className="text-xs">Dashboard</span>
              </Link>
              <Link
                href={`/user/${business?.username}/feedbacks`}
                onClick={() =>
                  handleNavigation(`/user/${business?.username}/feedbacks`)
                }
                className={`flex flex-col items-center gap-1 ${
                  pathname.startsWith(`/user/${business?.username}/feedbacks`)
                    ? "text-yellow-400 font-semibold"
                    : "text-gray-300 hover:text-yellow-400"
                }`}
              >
                <MessageCircle className="h-6 w-6" />
                <span className="text-xs">Feedbacks</span>
              </Link>

              <motion.div
                onClick={(e) => {
                  e.preventDefault();

                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="flex flex-col items-center gap-1 text-gray-300 hover:text-yellow-400 transition-colors cursor-pointer"
                whileTap={{ scale: 0.95 }}
              >
                <Mail className="h-6 w-6 text-gray-300 hover:text-yellow-400" />
                <span className="text-xs">Contact</span>
              </motion.div>
            </>
          ) : (
            <>
              <div
                onClick={() => handleNavigation("/")}
                className="flex flex-col items-center gap-1"
              >
                <Home
                  className={`h-6 w-6 text-gray-300 hover:text-yellow-400`}
                />
                <span className={`text-xs text-gray-300 hover:text-yellow-400`}>
                  Home
                </span>
              </div>
              <div
                onClick={() => handleNavigation("/purpose")}
                className="flex flex-col items-center gap-1"
              >
                <BarChart2 className="h-6 w-6 text-gray-300 hover:text-yellow-400" />
                <span className="text-xs text-gray-300 hover:text-yellow-400">
                  Purpose
                </span>
              </div>
              <div
                onClick={() => handleNavigation("/pricing")}
                className="flex flex-col items-center gap-1"
              >
                <Gem className="h-6 w-6 text-gray-300 hover:text-yellow-400" />
                <span className="text-xs text-gray-300 hover:text-yellow-400">
                  Pricing
                </span>
              </div>
              <div
                onClick={() => handleNavigation("/guide")}
                className="flex flex-col items-center gap-1"
              >
                <Book className="h-6 w-6 text-gray-300 hover:text-yellow-400" />
                <span className="text-xs text-gray-300 hover:text-yellow-400">
                  Guide
                </span>
              </div>
              <div
                className="flex flex-col items-center gap-1"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <Mail className="h-6 w-6 text-gray-300 hover:text-yellow-400" />
                <span className="text-xs text-gray-300 hover:text-yellow-400">
                  Contact
                </span>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}

export default MobileNav;

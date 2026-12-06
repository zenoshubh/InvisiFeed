"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "motion/react";
import UserNav from "@/components/navigation/user-nav";

function Navbar() {
  const { data: session, status } = useSession();
  const business = session?.user;
  const [isMobile, setIsMobile] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  // Check for mobile screen size
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleNavigation = (route) => {
    if (route === pathname) return;
    router.push(route);
  };

  const isMarketingRoute =
    pathname === "/" ||
    pathname === "/pricing" ||
    pathname === "/purpose" ||
    pathname === "/guide" ||
    pathname === "/privacy-policy" ||
    pathname === "/terms-of-service";

  const isActiveRoute = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const getLinkClass = (href) =>
    isActiveRoute(href)
      ? "text-yellow-400 font-semibold transition-colors cursor-pointer"
      : "text-gray-300 hover:text-yellow-400 transition-colors cursor-pointer";

  const marketingLinks = [
    { href: "/", label: "Home" },
    { href: "/purpose", label: "Purpose" },
    { href: "/guide", label: "Guide" },
    { href: "/pricing", label: "Pricing" },
  ];

  const businessLinks = business
    ? [
        { href: `/user/${business?.username}/generate`, label: "Generate" },
        { href: `/user/${business?.username}/dashboard`, label: "Dashboard" },
        { href: `/user/${business?.username}/feedbacks`, label: "Feedbacks" },
      ]
    : [];

  const activeNavLinks =
    !isMarketingRoute && business ? businessLinks : marketingLinks;

  return (
    <nav className="p-4 md:p-6 bg-[#0A0A0A] text-white shadow-lg border-b border-yellow-400/10">
      <div className="container mx-auto flex items-center justify-between">
        {/* Logo/Brand Name */}
        <Link href="/" className="flex items-center gap-2 cursor-pointer">
          <span className="text-2xl font-bold text-yellow-400 cursor-pointer">
            InvisiFeed
          </span>
        </Link>

        {/* Navigation Links - Desktop */}
        <div className="hidden md:flex flex-row items-center gap-6 absolute left-1/2 -translate-x-1/2">
          {activeNavLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={getLinkClass(item.href)}
            >
              {item.label}
            </Link>
          ))}
          <motion.div
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="text-gray-300 hover:text-yellow-400 transition-colors cursor-pointer"
          >
            Contact
          </motion.div>
        </div>

        {/* UserNav for both mobile and desktop */}
        <UserNav isMobile={isMobile} />
      </div>
    </nav>
  );
}

export default Navbar;

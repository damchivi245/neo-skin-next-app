import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";
import { roleRules } from "@/constant/data";

export default withAuth(
  function middleware(req) {
    type Role = keyof typeof roleRules;
    const role = (req.nextauth.token?.role || "guest") as Role;
    const path = req.nextUrl.pathname;
    const rules = roleRules[role];

    if (rules?.deny?.some((p) => pathMatch(path, p))) {
      return NextResponse.redirect(new URL(rules.redirectTo, req.url));
    }

    // if (rules?.allow?.length && !rules.allow?.some((p) => pathMatch(path, p))) {
    //   return NextResponse.redirect(new URL(rules.redirectTo, req.url));
    // }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: () => true,
    },
  }
);

function pathMatch(path: string, pattern: string): boolean {
  const regex = new RegExp(
    "^" + pattern.replace(/:\w+\*/g, ".*").replace(/:\w+/g, "[^/]+") + "$"
  );
  return regex.test(path);
}

export const config = {
  matcher: ["/((?!_next|api/auth|static|favicon.ico).*)"],
};

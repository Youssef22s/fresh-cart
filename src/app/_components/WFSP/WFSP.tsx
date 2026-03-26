"use client"

import { SessionProvider } from "next-auth/react";
import { ReactNode } from "react";

// << Wrapper For Session >>
export default function WFSP({
  children,
}: {
  children: ReactNode;
}) {
  return <SessionProvider>{children}</SessionProvider>;
}

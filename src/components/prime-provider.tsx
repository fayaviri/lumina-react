"use client";

import * as React from "react";

import { PrimeReactProvider } from "primereact/api";

import { primePassthrough } from "@/lib/prime-passthrough";

export function PrimeSSRProvider({ children }: { children: React.ReactNode }) {
  return (
    <PrimeReactProvider value={{ ripple: false, unstyled: true, pt: primePassthrough }}>
      {children}
    </PrimeReactProvider>
  );
}

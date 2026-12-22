"use client";

import dynamic from "next/dynamic";

// below-the-fold + extras load after the hero, off the critical path
export const Below = dynamic(() => import("./Below"));

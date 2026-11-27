"use client";

import { useEffect } from "react";
import { useCart } from "@/store/cart";

/** Loads the persisted cart after mount so server and first client render match. */
export function CartHydrator() {
  useEffect(() => {
    void useCart.persist.rehydrate();
  }, []);
  return null;
}

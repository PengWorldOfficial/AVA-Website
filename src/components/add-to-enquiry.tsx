"use client";

import { useState } from "react";
import { Check, Plus } from "lucide-react";
import { useEnquiry } from "@/components/enquiry-provider";
import { cn } from "@/lib/utils";

export function AddToEnquiry({
  productId,
  className,
}: {
  productId: string;
  className?: string;
}) {
  const { add } = useEnquiry();
  const [added, setAdded] = useState(false);

  return (
    <button
      type="button"
      onClick={() => {
        add(productId);
        setAdded(true);
        window.setTimeout(() => setAdded(false), 1400);
      }}
      className={cn(
        "inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-forest px-4 text-sm font-semibold text-white transition-colors hover:bg-leaf",
        className,
      )}
    >
      {added ? <Check className="size-4" aria-hidden /> : <Plus className="size-4" aria-hidden />}
      {added ? "Added" : "Add to enquiry"}
    </button>
  );
}

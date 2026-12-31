"use client";

import { useState } from "react";
import { PricingTable } from "@clerk/nextjs";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type BillingScope = "user" | "organization";

export default function PricingTabs() {
  const [scope, setScope] = useState<BillingScope>("user");

  return (
    <Tabs
      value={scope}
      onValueChange={(value) => setScope(value as BillingScope)}
      className="mt-12 w-full items-center">
      <TabsList className="relative isolate grid w-60 grid-cols-2">
        <span
          aria-hidden="true"
          style={{
            transform:
              scope === "user"
                ? "translate3d(0%, 0, 0)"
                : "translate3d(100%, 0, 0)",
          }}
          className="pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-md bg-primary transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        />
        <TabsTrigger
          value="user"
          className="z-10 data-[state=active]:bg-transparent">
          Individual
        </TabsTrigger>
        <TabsTrigger
          value="organization"
          className="z-10 data-[state=active]:bg-transparent">
          Team
        </TabsTrigger>
      </TabsList>

      <TabsContent value="user" className="mt-10 w-full">
        <PricingTable for="user" newSubscriptionRedirectUrl="/dashboard" />
      </TabsContent>

      <TabsContent value="organization" className="mt-10 w-full">
        <PricingTable
          for="organization"
          newSubscriptionRedirectUrl="/dashboard"
        />
      </TabsContent>
    </Tabs>
  );
}

"use client";

import { useActionState } from "react";
import { Check, Lock } from "lucide-react";
import { beginCheckoutAction, upgradeToProDirectAction } from "@/lib/actions/platform-actions";
import { subscriptionMatrix } from "@/lib/data/content";
import type { CheckoutState, SubscriptionTier } from "@/lib/types/domain";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface PricingCardsProps {
  activeTier: SubscriptionTier;
}

const initialCheckoutState: CheckoutState = {
  ok: false,
  tier: "free",
  message: ""
};

export function PricingCards({ activeTier }: PricingCardsProps) {
  const [checkoutState, checkoutAction, checkoutPending] = useActionState(beginCheckoutAction, initialCheckoutState);

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <Badge className="w-fit" variant="secondary">
              Free
            </Badge>
            <CardTitle className="text-2xl">$0 / month</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="space-y-2 text-sm text-slate-700">
              <li className="inline-flex items-center gap-2">
                <Check className="h-4 w-4 text-primary" strokeWidth={1.8} />
                Limited practice
              </li>
              <li className="inline-flex items-center gap-2">
                <Check className="h-4 w-4 text-primary" strokeWidth={1.8} />
                1 mock total
              </li>
              <li className="inline-flex items-center gap-2">
                <Check className="h-4 w-4 text-primary" strokeWidth={1.8} />
                Basic feedback
              </li>
            </ul>
            <form action={checkoutAction}>
              <input type="hidden" name="tier" value="free" />
              <Button type="submit" variant="outline" className="w-full" disabled={checkoutPending}>
                {activeTier === "free" ? "Current Plan" : "Switch to Free"}
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="border-primary/25 bg-gradient-to-b from-indigo-50/40 to-white">
          <CardHeader>
            <Badge className="w-fit">Pro</Badge>
            <CardTitle className="text-2xl">$29 / month</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="space-y-2 text-sm text-slate-700">
              <li className="inline-flex items-center gap-2">
                <Check className="h-4 w-4 text-primary" strokeWidth={1.8} />
                Unlimited practice and mock retakes
              </li>
              <li className="inline-flex items-center gap-2">
                <Check className="h-4 w-4 text-primary" strokeWidth={1.8} />
                Full adaptive tip packs
              </li>
              <li className="inline-flex items-center gap-2">
                <Check className="h-4 w-4 text-primary" strokeWidth={1.8} />
                Study plan and progress tracking
              </li>
            </ul>
            <div className="grid gap-2 sm:grid-cols-2">
              <form action={checkoutAction}>
                <input type="hidden" name="tier" value="pro" />
                <Button type="submit" className="w-full" disabled={checkoutPending}>
                  Stripe Stub
                </Button>
              </form>
              <form action={upgradeToProDirectAction}>
                <Button type="submit" variant="outline" className="w-full">
                  <Lock className="mr-1.5 h-4 w-4" strokeWidth={1.8} />
                  Enable Pro (Local)
                </Button>
              </form>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Plan comparison</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3">
            {subscriptionMatrix.map((row) => (
              <div key={row.feature} className="grid grid-cols-[1.4fr_1fr_1fr] gap-3 rounded-xl border border-slate-200 p-3 text-sm">
                <div className="font-medium text-slate-900">{row.feature}</div>
                <div className="text-slate-700">{row.free}</div>
                <div className="text-slate-700">{row.pro}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {checkoutState.message ? (
        <Card>
          <CardContent className="p-4 text-sm text-slate-700">
            {checkoutState.message}
            {checkoutState.checkoutUrl ? (
              <a href={checkoutState.checkoutUrl} className="ml-2 font-medium text-primary underline">
                Open checkout stub
              </a>
            ) : null}
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}

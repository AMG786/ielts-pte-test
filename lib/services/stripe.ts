import type { SubscriptionTier } from "@/lib/types/domain";

interface StripeCheckoutResponse {
  checkoutUrl: string;
  tier: SubscriptionTier;
}

export async function createStripeCheckoutStub(tier: SubscriptionTier): Promise<StripeCheckoutResponse> {
  const checkoutUrl = `/pricing?checkout=stub&tier=${tier}`;

  return {
    checkoutUrl,
    tier
  };
}

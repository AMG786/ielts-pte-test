import { getCurrentUser, getSubscriptionForUser } from "@/lib/data/repository";
import type { SubscriptionTier } from "@/lib/types/domain";

export async function getActiveTier(): Promise<SubscriptionTier> {
  const user = await getCurrentUser();
  return getSubscriptionForUser(user.id);
}

export function isProTier(tier: SubscriptionTier) {
  return tier === "pro";
}

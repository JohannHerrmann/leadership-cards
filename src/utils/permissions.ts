export function canViewCard({
  isPremiumUser,
  cardIsPremium,
  totalCardsViewed,
}: {
  isPremiumUser: boolean;
  cardIsPremium: boolean;
  totalCardsViewed: number;
}) {
  if (isPremiumUser) return true;
  if (cardIsPremium) return false; // Premium-Karten gelockt
  return totalCardsViewed < 30; // 30 Free Cards
}

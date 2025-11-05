export const pagesWithoutFooter = ["/profile", "/booking-history", "/wishlist"];

export const shouldShowFooter = (pathname: string | null): boolean => {
  if (!pathname) return true;

  return !pagesWithoutFooter.some(page => pathname.startsWith(page));
};

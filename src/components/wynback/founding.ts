/* The founding-dealer offer. Change it here and the homepage band and /founding page follow.
 * Keep `placesLeft` honest: update it by hand as dealers join. */
export const FOUNDING = {
  totalPlaces: 10,
  placesLeft: 10,
  /** Sentence case, used mid-sentence: "…get your first 3 months free". */
  freePeriod: "your first 3 months free",
  /** Short form for headings. */
  freeShort: "3 months free",
  priceLockMonths: 12,
};

export const foundingPlacesText = () =>
  FOUNDING.placesLeft === FOUNDING.totalPlaces
    ? `${FOUNDING.totalPlaces} places`
    : FOUNDING.placesLeft > 0
      ? `${FOUNDING.placesLeft} of ${FOUNDING.totalPlaces} places left`
      : "All places taken";

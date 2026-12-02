/**
 * Genuine Google Business Profile reviews for Ramani Fernando Salons.
 *
 * NOTHING IN THIS FILE MAY BE INVENTED. Every review below was copied verbatim
 * from the branch's own Google listing: the reviewer name, the exact text and
 * the date Google displays are unchanged. Branch ratings and review counts are
 * the aggregates Google publishes on those listings.
 *
 * HOW TO ADD A BRANCH LATER
 * 1. Get the branch's Google review link (Google Maps > branch > "Write a review").
 * 2. Open the listing and copy its rating, review count and the reviews you want.
 * 3. Append one `GoogleBranchListing` object to `googleReviewBranches` below.
 * Nothing else changes: the homepage carousel reads this array, so branches
 * without a listing simply do not appear — no empty cards.
 *
 * `branchId` matches the ids in `src/data/locationsData.ts`.
 *
 * Per-review star ratings are not exposed by Google's public listing markup, so
 * `rating` is optional. When it is absent the card shows the branch's own Google
 * rating (labelled as such) instead of guessing a number for the reviewer.
 */

export interface GoogleReview {
  /** Stable id used as the React key. */
  id: string;
  /** Reviewer display name exactly as published on Google. */
  authorName: string;
  /** Date exactly as Google shows it, e.g. '4 months ago'. Omitted when not shown. */
  date?: string;
  /** Full review text, verbatim. Do not edit, trim or paraphrase. */
  text: string;
  /** Whole-star rating 1-5 when known. Leave unset rather than estimating. */
  rating?: number;
}

export interface GoogleBranchListing {
  /** Matches the location id in `src/data/locationsData.ts`. */
  branchId: string;
  /** Full listing name as it appears on Google. */
  branchName: string;
  /** Short branch label shown on the review card. */
  branchLabel: string;
  /** City shown alongside the reviewer. */
  city: string;
  /** The branch's Google review link, as supplied by the salon. */
  googleReviewUrl: string;
  /** Canonical Google Maps listing URL for this branch. */
  googleListingUrl: string;
  /** Aggregate rating Google publishes for the listing. */
  googleRating: number;
  /** Aggregate review count Google publishes for the listing. */
  googleReviewCount: number;
  reviews: GoogleReview[];
}

export const googleReviewBranches: GoogleBranchListing[] = [
  {
    branchId: 'colombo-05-elibank',
    branchName: 'Ramani Fernando Salons Elibank Road',
    branchLabel: 'Elibank',
    city: 'Colombo 05',
    googleReviewUrl: 'https://g.page/r/CT76X0PPJMDGEAI/review',
    googleListingUrl: 'https://www.google.com/maps/place/?q=place_id:ChIJt1vBhsVb4joRPvpfQ88kwMY',
    googleRating: 4.2,
    googleReviewCount: 174,
    reviews: [
      {
        id: 'elibank-shobana-nagendra',
        authorName: 'Shobana Nagendra',
        date: '4 months ago',
        text: "I love the service at Ramani’s. I 1st went there about 20 years ago for lazer hair removal to the Borella salon, which was so effective. It was done by Marina very efficiently. Now I go to Chalana every time I need to have my hair put up, he does magic & knows exactly what I want. I go regularly to Mitchell for a cleanse. She is very good & I come back feeling fabulous!",
      },
      {
        id: 'elibank-nad-fuzzball',
        authorName: 'Nad Fuzzball',
        date: '2 years ago',
        text: "I went for a hair cut and color yesterday, and I got it done by Chloè. I loved the service, it was so comfortable and felt like home, and everyone treated me great starting from the reception. Chloe was amazing as usual and she did an amazing hair color on me just like I requested, I suggest anyone going there to get their hair color by her. And their hospitality was so great, I loved everything about them, will be definitely going again :)",
      },
      {
        id: 'elibank-dahami-fonseka',
        authorName: 'Dahami Fonseka',
        date: '4 months ago',
        text: "Had a superb oil massage with Oshadhi at Ramani Fernando Salons Elibank. She was very attentive, and thorough and did an excellent job with a lot of care & dedication. Wishing her all the best — highly recommend!",
      },
      {
        id: 'elibank-shehani-haddon',
        authorName: 'Shehani Haddon',
        date: '3 years ago',
        text: "Visited this salon at Elibank road to get my eyebrows and upper lip done, even though the place was a bit smaller, the service was really good! The staff were super friendly and accommodating, which I believe is a very important feature to have in the beauty industry; they make you want to visit again. The service was up to the standard, really professional and the result looked great! Would recommend!",
      },
    ],
  },
  {
    branchId: 'colombo-hilton',
    branchName: 'Ramani Fernando Salons Hilton Colombo',
    branchLabel: 'Hilton Colombo',
    city: 'Colombo 02',
    googleReviewUrl: 'https://g.page/r/CTXQdnQxluqBEAI/review',
    googleListingUrl: 'https://www.google.com/maps/place/?q=place_id:ChIJVTZEHgBZ4joRNdB2dDGW6oE',
    googleRating: 5,
    googleReviewCount: 2,
    reviews: [
      {
        id: 'hilton-y-w',
        authorName: 'Y W',
        date: 'a month ago',
        text: "Fantastic experience at Ramani’s Hilton, as always! Mekala and the team provided excellent service throughout my visit, delivering a brilliant rebonding result yet again. They took the utmost care of my hair at every step. Highly recommend this salon for their professionalism and stellar work!",
      },
      {
        id: 'hilton-sayuri-dayarathna',
        authorName: 'Sayuri Dayarathna',
        date: '3 weeks ago',
        text: "It’s was very calming and a chill experience. He understood my vision and did my hair just as I wanted . Perfect . Overall amazing and props to my hairdresser Gayan Madushanka",
      },
    ],
  },
  {
    branchId: 'borella-total-care',
    branchName: 'Ramani Fernando Salons RF Total Care Borella',
    branchLabel: 'Borella Total Care',
    city: 'Colombo 08',
    googleReviewUrl: 'https://g.page/r/CdETR2_2eMo5EAI/review',
    googleListingUrl: 'https://www.google.com/maps/place/?q=place_id:ChIJdSQvI55Z4joR0RNHb_Z4yjk',
    googleRating: 4.2,
    googleReviewCount: 206,
    reviews: [
      {
        id: 'borella-mekhala-siriwardana',
        authorName: 'Mekhala Siriwardana',
        text: "I have been a client of Ramani Fernando Salon for over 20 years. Today, I had a facial treatment, and Marina provided an exceptional skincare routine along with a thoroughly relaxing face massage. The entire experience was wonderful, so relaxing that I nearly fell asleep. Afterward, I was served a lovely cup of hot coffee, which was greatly appreciated. Thank you, Marina, and thank you, Ramani Fernando Salon. Please keep up the excellent work!",
      },
      {
        id: 'borella-abigail-perera',
        authorName: 'Abigail Perera',
        text: "Was nervous about cutting my hair short since that can go sideways easily. My hair came out looking brilliant and the colours I got are so vibrant! My stylist Shehari was so easy to talk to and she did a great job 😊",
      },
      {
        id: 'borella-aj-perera',
        authorName: 'AJ Perera',
        date: 'a year ago',
        text: "I went for a haircut and was assisted by Mr. Akila, who was very diligent and attentive throughout the process. He made sure the haircut suited my expectations perfectly. Very professional service — highly recommended!",
      },
      {
        id: 'borella-s-algama',
        authorName: 'S Algama',
        text: "Absolutely love this salon! Staff at this branch were cheerful and friendly. The atmosphere is super kid-friendly, clean, and welcoming.",
      },
    ],
  },
  {
    branchId: 'kandy-salon',
    branchName: 'Ramani Fernando Salons Kandy',
    branchLabel: 'Kandy',
    city: 'Kandy',
    googleReviewUrl: 'https://g.page/r/CRzbGbdNHMsnEAI/review',
    googleListingUrl: 'https://www.google.com/maps/place/?q=place_id:ChIJV2BnFc9p4zoRHNsZt00cyyc',
    googleRating: 4,
    googleReviewCount: 30,
    reviews: [
      {
        id: 'kandy-ishara-jirasinha',
        authorName: 'Ishara Jirasinha',
        text: "Great place for haircuts, hair colouring, and braiding. Highly recommend Cyron for great service and results.",
      },
      {
        id: 'kandy-achini-purnima-de-silva',
        authorName: 'Achini Purnima De Silva',
        date: '2 years ago',
        text: "Highly recommend this place! Specially Miss. Anusha (she is my hairdresser). I have been availing their service as a customer since 2022. They really care about providing great service!",
      },
      {
        id: 'kandy-chris',
        authorName: 'Chris',
        date: '2 years ago',
        text: "Amazing crew! Facial, mani and pedi was excellent! Time was well spent. Suggest relocate to accommodate parking and easy access for customers due to weather conditions and for safety. Not handicap accessible. Plenty of coffee and tea provided throughout the day.",
      },
      {
        id: 'kandy-dharshini-samaranayake',
        authorName: 'Dharshini Samaranayake',
        date: '2 years ago',
        text: "The place is relatively clean and staff are courteous. The new place is a improved environment with space. They offer a range of services and prices are reasonable",
      },
    ],
  },
];

export interface GoogleReviewEntry extends GoogleReview {
  branchId: string;
  branchName: string;
  branchLabel: string;
  city: string;
  googleReviewUrl: string;
  googleListingUrl: string;
  branchRating: number;
  branchReviewCount: number;
}

/** Flat list of every review across the branches that have a Google listing. */
export const googleReviews: GoogleReviewEntry[] = googleReviewBranches.flatMap((branch) =>
  branch.reviews.map((review) => ({
    ...review,
    branchId: branch.branchId,
    branchName: branch.branchName,
    branchLabel: branch.branchLabel,
    city: branch.city,
    googleReviewUrl: branch.googleReviewUrl,
    googleListingUrl: branch.googleListingUrl,
    branchRating: branch.googleRating,
    branchReviewCount: branch.googleReviewCount,
  }))
);

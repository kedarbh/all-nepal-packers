// Real Google reviews, in the customers' own words (emoji left out).
// Update googleReviews when the numbers on the Google profile change.
export const googleReviews = {
  rating: "4.9",
  count: 376,
  url: "https://www.google.com/maps/place/?cid=8372349515817937419",
};

export type Review = { name: string; stars: number; text: string };

// The homepage shows the first four; the reviews page shows all of them.
export const reviews: Review[] = [
  {
    name: "Nissan Rai",
    stars: 5,
    text: "Recently moved all my apartment stuffs from Kathmandu to morang. Everything was handled professionally and with care. They visited on given time for packaging, loading everything was very punctual . All items were delivered very safely without any delay. Thank you all Nepal packers and movers for your service. Definitely recommended for those who are looking to moving across country .",
  },
  {
    name: "Shiva Khulal",
    stars: 5,
    text: "I recently used all Nepal Packers and movers for my home move and couldn't be happier.They were professional, efficient and careful with my belongings.the entire process was stress - free and they even halped me disassemble And reassemble furniture. highly recommend!",
  },
  {
    name: "Alisha Karki",
    stars: 5,
    text: "All nepal packers and movers helped me move my house at an affordable price.they made sure that no goods were damaged during the translation. They are the best and professional movers and packers.i will recommend their services to my friends and family.",
  },
  {
    name: "Navneet Rauniyar",
    stars: 5,
    text: "They are experienced team....co operative....Packed,Moved my all stuffs safely out of town.....They did that too in reasonable price....",
  },
  {
    name: "sunita chhetri",
    stars: 5,
    text: "Very professional, well behaved staffs ..packing was superb and really managed well...recommend their services for shifting as their service is satisfactory",
  },
  {
    name: "CA Diwakar Pandey",
    stars: 5,
    text: "Highly dedicated & motivated team of service providers. We are fully satisfied with the servuce of team . I highly recommend to others as well.",
  },
  {
    name: "GetRight seo",
    stars: 5,
    text: "Best decision i made hiring these guys....I still cant believe these guys managed to move my giant and heavy bed which was literally impossible and they did it without a single scratch...other smaller furniture were a cake walk for them....HIGJLY HIGHLY recommend them...100% The owner Umesh Dhungel even got his hands dirty in helping us shift floors",
  },
  {
    name: "Paras Dhungel",
    stars: 5,
    text: "All Nepal packers and movers made my move stress free.Ther team was punctual, professional, and handled everything with care Highly recommend namaste All Nepal movers.",
  },
];

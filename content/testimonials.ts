export type Testimonial = {
  quote: string;
  author: string;
  category: string;
  city: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "We went from filing returns 10 days late every month to being filed by the 8th. The WhatsApp group with our accountant is the best part.",
    author: "Apparel seller",
    category: "Amazon + Meesho",
    city: "Surat",
  },
  {
    quote:
      "Got our GSTIN restored in 12 days after a suspension scare. Our payouts resumed the same week. Worth every rupee.",
    author: "Home goods seller",
    category: "Amazon",
    city: "Jaipur",
  },
  {
    quote:
      "They took over 9 GSTINs across states that our old CA could not handle. One point of contact for all of them now.",
    author: "Electronics seller",
    category: "Flipkart + Amazon",
    city: "Indore",
  },
];

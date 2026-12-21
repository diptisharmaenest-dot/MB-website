export type FAQItem = {
  question: string
  answer: string
}

/** FAQ page copy — written from Mother Bhojan's real ordering and kitchen-onboarding flows. */
export const platformFaqs: FAQItem[] = [
  {
    question: 'What is Mother Bhojan?',
    answer:
      "Mother Bhojan connects you with home chefs near you for fresh, home-cooked meals. Every kitchen belongs to a named home chef cooking in their own home, and our team visits and checks each one before it goes live.",
  },
  {
    question: 'How do I order?',
    answer:
      'Find a verified kitchen within 5 km of you, choose from the menu, confirm your number with a quick OTP and pay securely by UPI, card or net banking. You can follow your order as it is accepted, picked up and delivered.',
  },
  {
    question: 'Is there a minimum order?',
    answer:
      'Yes. The minimum order value is ₹199, which allows every meal to be cooked fresh to order.',
  },
  {
    question: 'Which areas do you deliver to?',
    answer:
      'We are serving Mohali first, with the rest of the Tricity coming next. You will see the kitchens that can deliver to you once you share your location.',
  },
  {
    question: 'How do you check a kitchen before it goes live?',
    answer:
      'Our team visits every kitchen in person for a detailed hygiene check, tastes the cooking at home, and helps the chef complete FSSAI registration and KYC. Only then does the store open on Mother Bhojan.',
  },
  {
    question: 'What if something is wrong with my order?',
    answer:
      "We stand behind every order. If a meal arrives cold, late or not as expected, let us know. A member of our team will look into it and resolve it quickly and fairly.",
  },
  {
    question: 'I cook at home. How do I open my kitchen?',
    answer:
      'Tap “Open your kitchen” and complete a short application form. A Community Manager will call you within 24 hours and guide you through each step until your store is live.',
  },
  {
    question: 'Do I need a commercial kitchen?',
    answer:
      'No. You cook in your own home kitchen, which needs to be clean and well maintained. Our team will visit, review it with you and help with any improvements.',
  },
]

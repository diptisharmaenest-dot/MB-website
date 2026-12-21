/** Home "How Mother Bhojan works" — two journeys, four steps each (MB-33 onboarding + customer order flow). */
export type HowItWorksStep = {
  title: string
  body: string
  /** Short outcome label shown when the step is active. */
  chip: string
  /** Optional phrase inside `body` to emphasise. */
  highlight?: string
}

export type HowItWorksJourney = {
  id: 'family' | 'kitchen'
  tabLabel: string
  /** Short tab label for phones. */
  tabShort: string
  kicker: string
  title: string
  steps: [HowItWorksStep, HowItWorksStep, HowItWorksStep, HowItWorksStep]
}

export const FAMILY_JOURNEY: HowItWorksJourney = {
  id: 'family',
  tabLabel: 'I want to order food',
  tabShort: 'Order food',
  kicker: 'For families',
  title: 'Order home food',
  steps: [
    {
      title: 'Meet a home chef near you',
      body: 'Every kitchen has a name and a face, and our team has visited each one in person.',
      chip: 'Verified kitchens near you',
    },
    {
      title: 'Choose your day and meal',
      body: 'Order for today or schedule a meal for later in the week.',
      chip: 'Day & meal chosen',
    },
    {
      title: 'Cooked fresh, just for you',
      body: 'Pay securely by UPI, card or net banking. Your meal is prepared only after you order.',
      chip: 'Paid · cooking for you',
    },
    {
      title: 'Sealed and delivered warm',
      body: 'Packed in a paper bag, closed with a safety seal and tracked to your door.',
      chip: 'Delivered warm',
    },
  ],
}

export const KITCHEN_JOURNEY: HowItWorksJourney = {
  id: 'kitchen',
  tabLabel: 'I want to cook from home',
  tabShort: 'Cook from home',
  kicker: 'For home chefs',
  title: 'Open your kitchen',
  steps: [
    {
      title: 'Apply online',
      body: 'The form takes about 2 minutes. A Community Manager calls you within 24 hours.',
      chip: 'Call done',
    },
    {
      title: 'Kitchen visit',
      body: 'Our team checks hygiene with you and helps with any improvements. No commercial kitchen required.',
      chip: 'Kitchen verified',
    },
    {
      title: 'Tasting and menu approval',
      body: 'Our food team tastes your dishes and approves your menu, together with the Community Manager.',
      highlight: 'together with the Community Manager',
      chip: 'Menu approved',
    },
    {
      title: 'Your kitchen goes live',
      body: 'Customers order from you by name, and our team supports you as you grow.',
      chip: 'Kitchen live',
    },
  ],
}

export const HOW_IT_WORKS_JOURNEYS = [FAMILY_JOURNEY, KITCHEN_JOURNEY] as const

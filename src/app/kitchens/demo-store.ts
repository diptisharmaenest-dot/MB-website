import type { ChefStore, ChefStoreDetail, StoreDish } from '@/features'
import type { StoreFrontCategory } from '@/shared/components/sections/StoreFront/StoreFront'
import type { WeeklySchedule } from '@/shared/components/sections/StoreFront/schedule'
// Sample photos only (no people). Swap the real chef's profile photo in when the real one arrives.
import cover from '@/assets/images/demo-store/cover-mezze.jpg'
import mezzePlatter from '@/assets/images/demo-store/mezze-platter.jpg'
import cheeseburger from '@/assets/images/demo-store/cheeseburger.jpg'
import streetTacos from '@/assets/images/demo-store/street-tacos.jpg'
import malaiKofta from '@/assets/images/demo-store/malai-kofta.jpg'
import paneerTikka from '@/assets/images/demo-store/paneer-tikka.jpg'
import palakPaneer from '@/assets/images/demo-store/palak-paneer.jpg'
import choleBhature from '@/assets/images/demo-store/chole-bhature.jpg'
import chickenBiryani from '@/assets/images/demo-store/chicken-biryani.jpg'
import pavBhaji from '@/assets/images/demo-store/pav-bhaji.jpg'
import masalaDosa from '@/assets/images/demo-store/masala-dosa.jpg'
import gajarHalwa from '@/assets/images/demo-store/gajar-halwa.jpg'
import gulabJamun from '@/assets/images/demo-store/gulab-jamun.jpg'

/**
 * "Kiran's Kitchen" — an EXAMPLE store used as the live example from the
 * "Your name on the door" section. Not a real kitchen: the page shows an
 * "Example store" label and is not indexed. Real kitchens use back-end data only.
 */
export const DEMO_STORE_SLUG = 'kirans-kitchen'

/** Every sample dish is priced above ₹199. */
const dish = (
  dishName: string,
  price: number,
  description: string,
  img: { src: string },
  { veg = true, available = true } = {},
): StoreDish => ({
  dishName,
  price,
  description,
  dishImageUrl: img.src,
  rating: 0,
  isVeg: veg,
  inventoryAvailable: available,
  shiftType: '',
})

export const demoStoreDetail: ChefStoreDetail = {
  storeGuid: 'demo-kirans-kitchen',
  name: "Kiran’s Kitchen",
  coverImageUrl: cover.src,
  logoUrl: '',
  description: 'Mediterranean mezze, American burgers, Mexican tacos, Indian classics and sweets, cooked fresh in my home kitchen.',
  overallRating: 0,
  storeAddress: 'Mohali',
  storeOwnerName: 'Kiran',
  cuisineLabel: 'Mediterranean • American • Indian • Sweets',
  reviews: [],
  menuCategories: [
    {
      categoryName: 'World Kitchen',
      dishes: [
        dish('Mezze Platter', 349, 'Hummus, falafel, grilled halloumi, tzatziki, olives and warm pita.', mezzePlatter),
        dish('Cheeseburger', 299, 'Chargrilled patty, cheddar and caramelised onions in a sesame bun, with fries.', cheeseburger, { veg: false }),
        dish('Street Tacos (3)', 279, 'Chargrilled meat, avocado, corn, pico de gallo and queso fresco, with two salsas.', streetTacos, { veg: false }),
      ],
    },
    {
      categoryName: 'Indian Classics',
      dishes: [
        dish('Malai Kofta', 279, 'Paneer koftas in a rich cashew-cream gravy, served with 2 butter naan.', malaiKofta),
        dish('Chicken Biryani', 299, 'Dum-cooked basmati with tender chicken, fried onions, mint and a boiled egg.', chickenBiryani, { veg: false }),
        dish('Paneer Tikka', 249, '6 pcs of charcoal-grilled paneer with peppers and onion in a spiced marinade.', paneerTikka),
        dish('Palak Paneer', 239, 'Soft paneer in a smooth spinach gravy, finished with cream and cashews.', palakPaneer),
        dish('Chole Bhature', 219, 'Spicy Punjabi chole topped with butter, served with 2 fluffy bhature.', choleBhature),
        dish('Pav Bhaji', 209, 'Buttery mashed-veg bhaji with 2 toasted pav, onion and lemon.', pavBhaji),
        dish('Masala Dosa', 209, 'Crisp dosa with potato masala, coconut chutney and sambar.', masalaDosa),
      ],
    },
    {
      categoryName: 'Sweets',
      dishes: [
        dish('Gajar Halwa', 219, 'Slow-cooked carrot halwa with rabri, pistachios and almonds.', gajarHalwa),
        dish('Gulab Jamun', 209, '4 soft khoya jamuns in warm cardamom-saffron syrup.', gulabJamun),
      ],
    },
  ],
}

/** The example store as a card on the All Kitchens page (shown while real kitchens are hidden). */
export const demoStoreCard: ChefStore = {
  storeId: DEMO_STORE_SLUG,
  storeName: demoStoreDetail.name,
  address: 'Mohali',
  logoUrl: '',
  coverImageUrl: cover.src,
  categories: ['Mediterranean', 'American', 'Indian', 'Non-veg'],
  overallRating: 0,
  storeOwnerName: 'Kiran',
}

/** The same menu in the store components' shape — used by the Home previews so they match the page. */
export const demoStoreCategories: StoreFrontCategory[] = demoStoreDetail.menuCategories.map((c) => ({
  name: c.categoryName,
  dishes: c.dishes.map((d) => ({
    name: d.dishName,
    description: d.description,
    price: d.price,
    image: d.dishImageUrl,
    available: d.inventoryAvailable,
    veg: d.isVeg,
  })),
}))

/** Sample weekly cooking schedule (Sun → Sat). Sunday lunch only. */
const LUNCH = 'Lunch · 12:30–2:30 PM'
const DINNER = 'Dinner · 7:30–9:30 PM'
export const demoStoreSchedule: WeeklySchedule = [
  [LUNCH],
  [LUNCH, DINNER],
  [LUNCH, DINNER],
  [LUNCH, DINNER],
  [LUNCH, DINNER],
  [LUNCH, DINNER],
  [LUNCH, DINNER],
]

/** Both Home previews show exactly these dishes: first three categories, two dishes each. */
export const demoPreviewMenu: StoreFrontCategory[] = demoStoreCategories
  .slice(0, 3)
  .map((c) => ({ ...c, dishes: c.dishes.slice(0, 2) }))

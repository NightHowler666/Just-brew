import { CartMap, FulfillmentMode, MenuItem } from '../types';

export const BRAND_LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrArsy8GEj_XFASX1ylzC9eEQ71Z-a9JGlDIKsO-vFdUBAtIcMflj7MBRx7sxIoq9_Kd2MtgBHQveDSdSa-DEB7J0aFdBi5o1Viuu4-8enBDV1JJrxx4F5PTzPg_k91TPcuLxnJ7124ICrsDg2eGcTgjqtj6tWyzyCEjNODjNUfVKtuVGrESyOSb-yIeVXgjVTaWZaytQFMmR93d5OpmFqy9kZ_sxBzelcA9eO9r5RxE-gkHBPcvlwYqsl2G';

export const HERO_CAMEO_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrDNzxbCBTbht3vUR4rMvm3AoAkp6uo_g5pCjw2BN7ioCOLCRjZjZGm2OzbZKKqWzRWCMoIEJmokApHOWlYV2gCV4evO-CpQeh7Bcsa1Jq7aRD0hnuK9Y2QM09MDZOW9j3yEne8ervdq68w1A8RLC5QwGhGyDwRC6IK2oG_bPLcAykMlLLRDJQMF7sQzVJT1Q4FrMObQsnDvZiI4ekDMQkMiu4dbK8CgKHS8_CG2sGH94j0zOS21mlUiBBA';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'coffee',
    name: 'Classic Hot Coffee',
    price: 49,
    category: 'drinks',
    prepTime: '4 mins',
    description: 'Rich South Indian roast whipped with hot frothed milk.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBZAgjL0-4k5vw5q3ZT0cydHM7rBPZ_7Po9spcR9LqLVvwDwZEGzW2FtAQS-1JYzNmMZlkYROcuxomJW0_-l3oq3eMp2LyiJcadEmSRmSDV69DHNB9am-VZ-eo4Vs9sHGM9mBkY6kqZJU1s6N7tnLhi1vsTfNfGnSxC0miDe3EY-4rshoxISsCaEVt4OK2IsZZmauuPQaZLvbTs-P0wSdo3p-Mnqs8JqLYGtlbTgvV5gKswfl9H',
  },
  {
    id: 'cappuccino',
    name: 'Classic Cappuccino',
    price: 79,
    category: 'drinks',
    prepTime: '5 mins',
    description: 'Double espresso shot topped with silky foam and cocoa dust.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDNzxbCBTbht3vUR4rMvm3AoAkp6uo_g5pCjw2BN7ioCOLCRjZjZGm2OzbZKKqWzRWCMoIEJmokApHOWlYV2gCV4evO-CpQeh7Bcsa1Jq7aRD0hnuK9Y2QM09MDZOW9j3yEne8ervdq68w1A8RLC5QwGhGyDwRC6IK2oG_bPLcAykMlLLRDJQMF7sQzVJT1Q4FrMObQsnDvZiI4ekDMQkMiu4dbK8CgKHS8_CG2sGH94j0zOS21mlUiBBA',
    badge: { label: 'Bestseller', tone: 'butter' },
  },
  {
    id: 'black-coffee',
    name: 'Bold Black Coffee',
    price: 45,
    category: 'drinks',
    prepTime: '3 mins',
    description: 'Clean, zero-sugar medium-dark roast brewed fresh.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDgLDJ8USQ4dXrnuy3uwXnSYP6YCt75pTd1OPcJKaNdOeeYp6oc7oT6QODtcEFMddrgRtKVGMyAKAOj3OBzJSO1hdYqdjlJhVNp5R4a1BzuAXTGSydZVJz_uFpVt_e9pLJ-Jq-6fflQd8BLpuvAQ3vvc34oyk7_A7xVRxQQwIKN8PhJjnZuDJLQGveXXijOShJQ9eZ70AlfOnhjuQnQceSpJv_mgNCWpl1vn_y00JSx56dVOwyVGc3ckBPTUg',
  },
  {
    id: 'tea',
    name: 'Masala Chai Tea',
    price: 35,
    category: 'drinks',
    prepTime: '4 mins',
    description: 'Assam tea simmered with crushed ginger and cardamom.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCOhU5TVyH60dn264c9D85fBC7lk6Fvz8Yezt60P6nqdH8dgeZmzNZs0Q42oyhG42KdNynZ8_px_cdNtYevbg25zFo6_C1WnolBGjbGuvFfmsg1Vf7N4X36mDdsrP7RjwsiPpVEYSD3ScELR-ZoXerdHDOD6epLox7VirfGFWUJxallGJs8EODdkXrV8lRKjuPb_8lr4WmY80uU3G6DvT1LKaxlPYDwJ-deI_A3aTF_eWc',
  },
  {
    id: 'sandwich',
    name: 'Grilled Cheese Sandwich',
    price: 89,
    category: 'snacks',
    prepTime: '7 mins',
    description: 'Melted cheddar, bell peppers, and mint chutney on sourdough.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDR8RL0nyGSFkyYtJ9fK74Yi0x7PwRFX-vw4bj4cvtPsYjhcUbt1unWiqhM_5er63S1V_GISoFr6XSfGlcRb6tph6Lv1xX_uMWCc8tj-QKDA7OI20aN9iDmh1REiIzKh8xAVhM9xLc3f9lwvKzFWlb3DrgmDTcBMqvJcoS8UzQ88kvwZWZWRKeRYEESLcHR59WbW_4Fpqk2z-92yMZtR19deQsqQG4EmatcBAT_KTWK3VBazdN_8gA',
  },
  {
    id: 'pizza',
    name: '7" Margherita Pizza',
    price: 149,
    category: 'snacks',
    prepTime: '10 mins',
    description: 'Hand-stretched thin crust, San Marzano sauce, and fresh basil.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCXgQb3_Sshg9kLheNSloQg9WIvjhLAtWeNI_r0qelMFRLy04-hqXIM_CUyTNtqJVbWPzGUENhRGe2utGSZMM99-xV0TQBydCEv4h_GtzbwznbLzrenhM1_YYgCztRJSg2MjpH3tweSFlARJt6eN4VFyO86LjqeoDY4ETTu_rUkzPdbULN_SjBAXO7PD6gSBjJLPMvBk461U8MPbr5UceJQVYhVDzyZTaaNDPXaekjLxuWnPj4',
    badge: { label: 'Fresh Baked', tone: 'blush' },
  },
  {
    id: 'waffles',
    name: 'Belgian Choco Waffle',
    price: 119,
    category: 'snacks',
    prepTime: '8 mins',
    description: 'Warm, crisp golden Belgian waffle drizzled with rich dark chocolate ganache.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrB3nZ6hfu_KinEahFRySbn3RvWfWVgcOu_kBO2O2O-DBVXR-od223mgSzRvFIRvKALAkA0JEziYEHe33wrQLvC9xP3u03JbBL01d9OA9HLP44p2iAYqVNhnVfjxqu0LeZhdt3tcrD511D_pAH3i007zpxOobGI_OxrZHYthNsq_BXHV6YEMnBdqjHh9UfNkeUqRjhkgZj3bkf5jvf5YWBRGQ1B0LdTusKrYvQ2NznSuCJxGSgqF4g',
    badge: { label: 'Sweet Treat', tone: 'butter' },
    featured: true,
  },
];

export const MENU_BY_ID: Record<string, MenuItem> = Object.fromEntries(
  MENU_ITEMS.map((item) => [item.id, item])
);

export const INITIAL_CART: CartMap = {
  cappuccino: { id: 'cappuccino', name: 'Classic Cappuccino', price: 79, qty: 1 },
  sandwich: { id: 'sandwich', name: 'Grilled Cheese Sandwich', price: 89, qty: 1 },
  waffles: { id: 'waffles', name: 'Belgian Choco Waffle', price: 119, qty: 1 },
};

export const MODE_MESSAGES: Record<FulfillmentMode, string> = {
  Pickup: 'Pickup • Ready in 10 mins',
  Delivery: 'Delivery • 25–30 mins (₹0 fee)',
  'Dine-in': 'Dine-in • Served to your table',
};

export const TABLE_OPTIONS = [
  'Table 1 (Window)',
  'Table 4 (Patio)',
  'Table 6 (Bar Counter)',
];

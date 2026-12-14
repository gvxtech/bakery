import nyCheesecakeImg from '../assets/stills/ny_cheesecake.webp';
import strawberryCheesecakeImg from '../assets/stills/strawberry_cheesecake.webp';
import chocolateCheesecakeImg from '../assets/stills/chocolate_cheesecake.webp';
import souffleCheesecakeImg from '../assets/stills/souffle_cheesecake.webp';
import batikCheesecakeImg from '../assets/stills/batik_cheesecake.webp';
import hazelnutCaramelImg from '../assets/stills/hazelnut_caramel.webp';
import basqueCheesecakeImg from '../assets/stills/basque_cheesecake.webp';
import blueberryCheesecakeImg from '../assets/stills/blueberry_cheesecake.webp';
import sansebastianCheesecakeImg from '../assets/stills/sansebastian_cheesecake.webp';
import chocolateSwirlImg from '../assets/stills/chocolate_swirl.webp';
import lemonTartImg from '../assets/stills/lemon_tart.webp';
import millionaireShortbreadImg from '../assets/stills/millionaire_shortbread.webp';
import delightPuddingImg from '../assets/stills/delight_pudding.webp';
import fruityRouladeImg from '../assets/stills/fruity_roulade.webp';
import garlicSwirlsImg from '../assets/stills/garlic_swirls.webp';
import chickenCalzoneImg from '../assets/stills/chicken_calzone.webp';
import wholeNyImg from '../assets/stills/whole_ny.webp';
import wholeSouffleImg from '../assets/stills/whole_souffle.webp';
import wholeHazelnutImg from '../assets/stills/whole_hazelnut.webp';
import wholeLemonTartImg from '../assets/stills/whole_lemon_tart.webp';
import grandFinaleImg from '../assets/stills/grand_finale.webp';

export type ProductCategory =
  | 'cheesecakes'
  | 'desserts'
  | 'bakery'
  | 'whole-cakes'
  | 'gift-hampers';

export interface BakeryProduct {
  id: string;
  number: string;
  name: string;
  category: ProductCategory;
  categoryLabel: string;
  shortDescription: string;
  longDescription: string;
  portion: string;
  priceLabel: string;
  image: string;
  secondaryFrame?: string;
  tastingNotes: string[];
  ingredients: string[];
  craftFocus: string;
  sceneFrame?: number;
}

export interface CinemaChapter {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  startProgress: number;
  endProgress: number;
  startFrame: number;
  endFrame: number;
  featuredProductIds: string[];
  hideOverlay?: boolean;
}

export const CINEMA_CHAPTERS: CinemaChapter[] = [
  {
    id: 'scene-01',
    number: '01',
    title: 'The Golden Beginning',
    subtitle: 'Handcrafted Artisan Bread',
    description:
      'Out of quiet forest-green shadow, champagne-gold warmth illuminates a blistered artisan crust and drifting flour mist.',
    startProgress: 0,
    endProgress: 0.13,
    startFrame: 1,
    endFrame: 30,
    featuredProductIds: [],
  },
  {
    id: 'scene-02',
    number: '02',
    title: 'The Art of Baking',
    subtitle: 'Wheat · Flour · Melting Butter',
    description:
      'Golden wheat grains cascade onto flaky pastry layers as cultured butter melts into rising warmth.',
    startProgress: 0.13,
    endProgress: 0.23,
    startFrame: 31,
    endFrame: 52,
    featuredProductIds: [],
  },
  {
    id: 'scene-03',
    number: '03',
    title: 'The Cheesecake World',
    subtitle: 'Nine Signature Artisanal Expressions',
    description:
      'Velvety New York, airy Japanese Soufflé, Belgian chocolate ganache, marbled Batik, berry compotes, and toasted hazelnut caramel.',
    startProgress: 0.23,
    endProgress: 0.54,
    startFrame: 53,
    endFrame: 130,
    featuredProductIds: [
      'ny-cheesecake',
      'japanese-souffle',
      'baked-chocolate',
      'batik-chocolate',
      'strawberry-cheesecake',
      'blueberry-cheesecake',
      'hazelnut-caramel',
    ],
  },
  {
    id: 'scene-04',
    number: '04',
    title: 'The World of Desserts',
    subtitle: 'European Patisserie & Layered Delights',
    description:
      'Rich chocolate ribbons unfold into torched meringue lemon tart, triple-layered millionaire shortbread, tiramisu, and delicate roulade.',
    startProgress: 0.54,
    endProgress: 0.68,
    startFrame: 131,
    endFrame: 161,
    featuredProductIds: [
      'tiramisu',
      'lemon-tart',
      'millionaire-shortbread',
      'delight-pudding',
      'white-fruity-roulade',
    ],
  },
  {
    id: 'scene-05',
    number: '05',
    title: 'The Savoury Collection',
    subtitle: 'Garlic Butter Swirls & Chicken Calzone',
    description:
      'Flaky herb-brushed swirls and golden baked calzone bursting with slow-simmered chicken and molten cheese.',
    startProgress: 0.68,
    endProgress: 0.8,
    startFrame: 162,
    endFrame: 191,
    featuredProductIds: ['butter-garlic-swirls', 'chicken-calzone'],
  },
  {
    id: 'scene-06',
    number: '06',
    title: 'Whole Cake Collection',
    subtitle: 'Celebration Centerpieces',
    description:
      'Complete whole cheesecakes and artisan tarts elevated on Carrara marble and brushed champagne-gold pedestals.',
    startProgress: 0.8,
    endProgress: 0.9,
    startFrame: 192,
    endFrame: 215,
    featuredProductIds: [
      'whole-ny-cheesecake',
      'whole-japanese-souffle',
      'whole-hazelnut-caramel',
      'whole-burnt-basque',
      'whole-lemon-tart',
    ],
  },
  {
    id: 'scene-07',
    number: '07',
    title: 'The Grand Finale',
    subtitle: 'LA FELICITÀ · Happiness Starts Here',
    description:
      'Every handcrafted creation gathered together in warm golden light beneath the original LA FELICITÀ emblem.',
    startProgress: 0.9,
    endProgress: 1.0,
    startFrame: 216,
    endFrame: 240,
    featuredProductIds: ['easter-gift-hamper'],
  },
];

export const BAKERY_PRODUCTS: BakeryProduct[] = [
  // SCENE 03 — SIGNATURE CHEESECAKES (Products 01–09)
  {
    id: 'ny-cheesecake',
    number: '01',
    name: 'New York Cheesecake',
    category: 'cheesecakes',
    categoryLabel: 'Signature Cheesecake',
    shortDescription:
      'Dense, velvety vanilla-bean cream cheese over a toasted golden biscuit crust, crowned with fresh berries.',
    longDescription:
      'Slow-baked in a gentle water bath for an unmistakable silk-dense crumb. Balanced with Madagascar vanilla, cultured cream cheese, a crisp butter-biscuit base, and fresh strawberry, blueberry, and garden mint.',
    portion: 'Artisan Slice · 170 g',
    priceLabel: 'Made to Order · Enquire',
    image: nyCheesecakeImg,
    tastingNotes: ['Silky Cream Cheese', 'Madagascar Vanilla', 'Golden Biscuit Crust'],
    ingredients: ['Cultured Cream Cheese', 'Madagascar Vanilla Bean', 'Digestive Biscuit', 'Cultured Butter', 'Fresh Berries'],
    craftFocus: 'Slow water-bath bake for crack-free, velvet density.',
    sceneFrame: 56,
  },
  {
    id: 'strawberry-cheesecake',
    number: '02',
    name: 'Strawberry Cheesecake',
    category: 'cheesecakes',
    categoryLabel: 'Signature Cheesecake',
    shortDescription:
      'Creamy classic cheesecake draped in glossy slow-simmered strawberry compote and fresh sliced berries.',
    longDescription:
      'Our signature rich cheesecake base finished with a jewel-toned homemade strawberry reduction, bright fresh-cut berries, and a delicate chocolate shard.',
    portion: 'Artisan Slice · 180 g',
    priceLabel: 'Made to Order · Enquire',
    image: strawberryCheesecakeImg,
    tastingNotes: ['Ruby Strawberry Glaze', 'Fresh Berry Crunch', 'Velvet Cream'],
    ingredients: ['Fresh Strawberries', 'Cream Cheese', 'Lemon Reduction', 'Graham Crust', 'Garden Mint'],
    craftFocus: 'Small-batch fruit reduction balanced for natural tartness.',
    sceneFrame: 115,
  },
  {
    id: 'baked-chocolate',
    number: '03',
    name: 'Baked Chocolate Cheesecake',
    category: 'cheesecakes',
    categoryLabel: 'Signature Cheesecake',
    shortDescription:
      'Deep dark-chocolate filling with mirror ganache, hand-curled chocolate shavings, and cocoa biscuit crust.',
    longDescription:
      'Crafted with single-origin dark couverture folded directly into rich cream cheese, crowned with silky chocolate ganache and crisp hand-shaved chocolate curls over a dark cocoa crust.',
    portion: 'Artisan Slice · 180 g',
    priceLabel: 'Made to Order · Enquire',
    image: chocolateCheesecakeImg,
    tastingNotes: ['Dark Couverture', 'Silky Ganache', 'Roasted Cocoa Crust'],
    ingredients: ['70% Dark Chocolate', 'Cream Cheese', 'Heavy Cream', 'Dutch Cocoa Biscuit', 'Sea Salt'],
    craftFocus: 'Tempered dark chocolate ganache pour with hand-turned curls.',
    sceneFrame: 76,
  },
  {
    id: 'japanese-souffle',
    number: '04',
    name: 'Japanese Soufflé Cheesecake',
    category: 'cheesecakes',
    categoryLabel: 'Signature Cheesecake',
    shortDescription:
      'Feather-light, airy sponge soufflé cheesecake with a golden crown, soft powdered sugar, and fresh berries.',
    longDescription:
      'Whipped meringue folded patiently into warm cream cheese custard, creating a cloud-like cotton texture that melts effortlessly on the palate beneath a gentle dusting of confectioners sugar.',
    portion: 'Artisan Slice · 135 g',
    priceLabel: 'Made to Order · Enquire',
    image: souffleCheesecakeImg,
    tastingNotes: ['Cloud-Light Sponge', 'Gentle Custard', 'Powdered Sugar'],
    ingredients: ['Whipped Egg Whites', 'Cream Cheese', 'Whole Milk', 'Cake Flour', 'Fresh Berries'],
    craftFocus: 'Precision temperature staging for soufflé lift without collapse.',
    sceneFrame: 65,
  },
  {
    id: 'batik-chocolate',
    number: '05',
    name: 'Baked Batik Chocolate Cheesecake',
    category: 'cheesecakes',
    categoryLabel: 'Signature Cheesecake',
    shortDescription:
      'Artfully marbled ribbons of dark chocolate and vanilla cream cheese over a crisp dark cocoa base.',
    longDescription:
      'Hand-swirled batter marrying rich cocoa and pure vanilla cream cheese into distinct batik ribbons, topped with dark chocolate drizzle and delicate curls.',
    portion: 'Artisan Slice · 180 g',
    priceLabel: 'Made to Order · Enquire',
    image: batikCheesecakeImg,
    tastingNotes: ['Cocoa & Cream Swirl', 'Dark Biscuit Base', 'Bittersweet Finish'],
    ingredients: ['Dark Chocolate', 'Cream Cheese', 'Vanilla Bean', 'Cocoa Crumb', 'Heavy Cream'],
    craftFocus: 'Hand-drawn marbling so every slice reveals a unique pattern.',
    sceneFrame: 92,
  },
  {
    id: 'hazelnut-caramel',
    number: '06',
    name: 'Hazelnut Caramel Cheesecake',
    category: 'cheesecakes',
    categoryLabel: 'Signature Cheesecake',
    shortDescription:
      'Creamy cheesecake crowned with toasted Piedmont hazelnuts, flowing amber caramel, and dark chocolate drizzle.',
    longDescription:
      'Golden caramel cascades over creamy baked cheesecake studded with fire-toasted, crushed hazelnuts and balanced with crisp biscuit crust.',
    portion: 'Artisan Slice · 190 g',
    priceLabel: 'Made to Order · Enquire',
    image: hazelnutCaramelImg,
    tastingNotes: ['Toasted Hazelnut', 'Salted Amber Caramel', 'Crisp Crust'],
    ingredients: ['Roasted Hazelnuts', 'Homemade Caramel', 'Cream Cheese', 'Cultured Butter', 'Biscuit Base'],
    craftFocus: 'Slow-ambered caramel poured warm to set into glossy ribbons.',
    sceneFrame: 125,
  },
  {
    id: 'burnt-basque',
    number: '07',
    name: 'Burnt Basque Cheesecake',
    category: 'cheesecakes',
    categoryLabel: 'Signature Cheesecake',
    shortDescription:
      'Deeply caramelised, rustic charred top giving way to a lush, custardy golden interior.',
    longDescription:
      'Baked at high heat without a crust so the exterior develops a smoky, mahogany caramelisation while the heart remains remarkably soft, custardy, and rich.',
    portion: 'Artisan Slice · 175 g',
    priceLabel: 'Made to Order · Enquire',
    image: basqueCheesecakeImg,
    tastingNotes: ['Caramelised Crust', 'Custardy Heart', 'Toasted Sugar'],
    ingredients: ['Cream Cheese', 'Heavy Cream', 'Free-Range Eggs', 'Caster Sugar', 'Vanilla'],
    craftFocus: 'High-heat deck bake for deep caramelised contrast.',
    sceneFrame: 235,
  },
  {
    id: 'blueberry-cheesecake',
    number: '08',
    name: 'Blueberry Cheesecake',
    category: 'cheesecakes',
    categoryLabel: 'Signature Cheesecake',
    shortDescription:
      'Silky vanilla cheesecake topped with deep-purple wild blueberry compote and plump fresh blueberries.',
    longDescription:
      'Bright wild blueberry preserve gently simmers until glossy and rich, cascading over velvety cheesecake and crisp golden biscuit crust.',
    portion: 'Artisan Slice · 180 g',
    priceLabel: 'Made to Order · Enquire',
    image: blueberryCheesecakeImg,
    tastingNotes: ['Wild Blueberry Compote', 'Creamy Vanilla', 'Golden Crust'],
    ingredients: ['Wild Blueberries', 'Cream Cheese', 'Lemon Zest', 'Butter Biscuit', 'Mint'],
    craftFocus: 'Whole-berry maceration preserving glossy jewel texture.',
    sceneFrame: 115,
  },
  {
    id: 'san-sebastian',
    number: '09',
    name: 'San Sebastián Cheesecake',
    category: 'cheesecakes',
    categoryLabel: 'Signature Cheesecake',
    shortDescription:
      'Authentic Spanish-style caramelised cheesecake with a molten, velvety center and rich chocolate option.',
    longDescription:
      'Inspired by the coastal patisseries of San Sebastián—deeply toasted edges cradling an ultra-creamy, spoon-soft core served with optional warm dark chocolate ganache.',
    portion: 'Artisan Slice · 185 g',
    priceLabel: 'Made to Order · Enquire',
    image: sansebastianCheesecakeImg,
    tastingNotes: ['Molten Center', 'Caramelised Rim', 'Optional Ganache Pour'],
    ingredients: ['Artisan Cream Cheese', 'Whipping Cream', 'Farm Eggs', 'Dark Ganache', 'Vanilla'],
    craftFocus: 'Precisely timed pull from the oven to lock in the creamy core.',
    sceneFrame: 235,
  },

  // SCENE 04 — THE WORLD OF DESSERTS (Products 10–14)
  {
    id: 'tiramisu',
    number: '10',
    name: 'Tiramisu',
    category: 'desserts',
    categoryLabel: 'Dessert Collection',
    shortDescription:
      'Espresso-soaked artisan savoiardi layered with whipped mascarpone cream and Dutch-process cocoa dusting.',
    longDescription:
      'Freshly pulled espresso meets delicate coffee-soaked sponge layers, cloud-light mascarpone sabayon, and a velvety crown of bitter-sweet cocoa.',
    portion: 'Individual Portion · 160 g',
    priceLabel: 'Made to Order · Enquire',
    image: chocolateSwirlImg,
    tastingNotes: ['Roasted Espresso', 'Whipped Mascarpone', 'Velvet Cocoa'],
    ingredients: ['Italian Mascarpone', 'Freshly Brewed Espresso', 'Savoiardi Sponge', 'Dutch Cocoa', 'Cream'],
    craftFocus: '24-hour chilled rest for seamless espresso-mascarpone marriage.',
    sceneFrame: 135,
  },
  {
    id: 'lemon-tart',
    number: '11',
    name: 'Lemon Tart',
    category: 'desserts',
    categoryLabel: 'Dessert Collection',
    shortDescription:
      'Crisp golden pâte sucrée filled with glossy citrus curd and crowned with torched Swiss meringue peaks.',
    longDescription:
      'Zesty fresh lemon juice and grated zest simmered with cultured butter into a vibrant, bright curd inside a crisp shortcrust shell, finished with flame-kissed meringue.',
    portion: 'Individual Tart Slice · 150 g',
    priceLabel: 'Made to Order · Enquire',
    image: lemonTartImg,
    tastingNotes: ['Bright Citrus Curd', 'Torched Meringue', 'Buttery Crust'],
    ingredients: ['Fresh Lemons', 'Cultured Butter', 'Swiss Meringue', 'Pastry Flour', 'Free-Range Eggs'],
    craftFocus: 'Hand-piped meringue peaks kissed lightly by flame.',
    sceneFrame: 145,
  },
  {
    id: 'millionaire-shortbread',
    number: '12',
    name: "Millionaire's Shortbread",
    category: 'desserts',
    categoryLabel: 'Dessert Collection',
    shortDescription:
      'Three decadent strata: crumbly all-butter shortbread, thick golden caramel, and smooth dark chocolate.',
    longDescription:
      'Precision-layered indulgence pairing tender baked shortbread with slow-cooked milk caramel and a crisp snap of tempered chocolate finished with flaky sea salt.',
    portion: 'Artisan Square / Slice · 140 g',
    priceLabel: 'Made to Order · Enquire',
    image: millionaireShortbreadImg,
    tastingNotes: ['Buttery Shortbread', 'Thick Milk Caramel', 'Flaky Sea Salt'],
    ingredients: ['Cultured Butter', 'Condensed Milk Caramel', 'Dark Couverture', 'Stone-Ground Flour', 'Sea Salt'],
    craftFocus: 'Balanced three-layer geometry with crisp chocolate snap.',
    sceneFrame: 155,
  },
  {
    id: 'delight-pudding',
    number: '13',
    name: 'La Felicità Delight Pudding',
    category: 'desserts',
    categoryLabel: 'Dessert Collection',
    shortDescription:
      'Signature layered glass dessert of silky chocolate mousse, whipped cream, sponge, and fresh berries.',
    longDescription:
      'Presented in an elegant glass vessel revealing strata of rich cocoa custard, Chantilly cream, dark chocolate shards, and ruby raspberries.',
    portion: 'Glass Cup · 175 g',
    priceLabel: 'Made to Order · Enquire',
    image: delightPuddingImg,
    tastingNotes: ['Chantilly Cream', 'Rich Chocolate Mousse', 'Fresh Raspberries'],
    ingredients: ['Dark Chocolate Mousse', 'Chantilly Cream', 'Cocoa Sponge', 'Fresh Raspberries', 'Blueberries'],
    craftFocus: 'Hand-layered in clear glass for contrasting spoonfuls.',
    sceneFrame: 218,
  },
  {
    id: 'white-fruity-roulade',
    number: '14',
    name: 'White Fruity Roulade',
    category: 'desserts',
    categoryLabel: 'Dessert Collection',
    shortDescription:
      'Delicate rolled vanilla sponge swirled with fresh whipped cream and vibrant seasonal fruit pieces.',
    longDescription:
      'Airy genoise sponge rolled gently around lightly sweetened dairy cream and jewel-cut strawberries and berries for a refreshing European classic.',
    portion: 'Artisan Spiral Slice · 150 g',
    priceLabel: 'Made to Order · Enquire',
    image: fruityRouladeImg,
    tastingNotes: ['Light Genoise Sponge', 'Fresh Whipped Cream', 'Seasonal Fruit'],
    ingredients: ['Vanilla Genoise', 'Fresh Dairy Cream', 'Strawberries', 'Blueberries', 'Powdered Sugar'],
    craftFocus: 'Warm-rolled sponge for a tight, tender spiral.',
    sceneFrame: 155,
  },

  // SCENE 05 — THE SAVOURY COLLECTION (Products 15–16)
  {
    id: 'butter-garlic-swirls',
    number: '15',
    name: 'Butter Garlic Swirls',
    category: 'bakery',
    categoryLabel: 'Bakery Collection',
    shortDescription:
      'Flaky golden laminated swirls basted with roasted garlic butter, flaky salt, and garden herbs.',
    longDescription:
      'Hand-rolled laminated pastry spirals baked to crisp golden perfection and finished warm out of the oven with aromatic roasted garlic-herb butter.',
    portion: 'Set of 3 Swirls · 240 g',
    priceLabel: 'Freshly Baked · Enquire',
    image: garlicSwirlsImg,
    tastingNotes: ['Flaky Pastry Layers', 'Roasted Garlic Butter', 'Fresh Herbs'],
    ingredients: ['Laminated Butter Dough', 'Roasted Garlic', 'Cultured Butter', 'Parsley & Thyme', 'Sea Salt'],
    craftFocus: 'Multiple cold-butter folds for crisp, shattering pastry rings.',
    sceneFrame: 165,
  },
  {
    id: 'chicken-calzone',
    number: '16',
    name: 'Chicken Calzone',
    category: 'bakery',
    categoryLabel: 'Bakery Collection',
    shortDescription:
      'Golden crusted hand-crimped calzone filled with herb-roasted chicken, molten cheese, and aromatics.',
    longDescription:
      'Artisan bread dough folded over tender spiced chicken, bubbling mozzarella & cheddar, sweet peppers, and herbs—baked until crisp outside and steaming within.',
    portion: 'Whole Calzone · 280 g',
    priceLabel: 'Freshly Baked · Enquire',
    image: chickenCalzoneImg,
    tastingNotes: ['Crisp Baked Crust', 'Molten Cheese', 'Herb-Roasted Chicken'],
    ingredients: ['Artisan Yeast Dough', 'Slow-Cooked Chicken', 'Mozzarella Blend', 'Oregano & Parsley', 'Garlic Oil'],
    craftFocus: 'Hand-crimped seal locking in steam and molten cheese.',
    sceneFrame: 180,
  },

  // SCENE 06 — WHOLE CAKES (Products 17–21)
  {
    id: 'whole-ny-cheesecake',
    number: '17',
    name: 'New York Cheesecake – 1 kg',
    category: 'whole-cakes',
    categoryLabel: 'Whole Cake Collection',
    shortDescription:
      'Complete 1 kg celebration cheesecake piped with whipped cream rosettes and topped with fresh berries.',
    longDescription:
      'Designed as the centerpiece for family gatherings and celebrations—our 1 kg signature New York cheesecake dressed in hand-piped cream crowns and seasonal berries.',
    portion: 'Whole Cake · 1 kg (8–10 Serves)',
    priceLabel: 'Pre-Order · Enquire',
    image: wholeNyImg,
    tastingNotes: ['1 kg Celebration Size', 'Piped Cream Crown', 'Fresh Berries'],
    ingredients: ['Cultured Cream Cheese', 'Madagascar Vanilla', 'Golden Biscuit Base', 'Chantilly Rosettes', 'Berries'],
    craftFocus: 'Whole-cake slow bake with custom message plaque available.',
    sceneFrame: 202,
  },
  {
    id: 'whole-japanese-souffle',
    number: '18',
    name: 'Japanese Soufflé Cheesecake – 500 g',
    category: 'whole-cakes',
    categoryLabel: 'Whole Cake Collection',
    shortDescription:
      'Complete 500 g pillowy golden soufflé cheesecake dusted with snow sugar and fresh mint.',
    longDescription:
      'A delicate whole 500 g cotton-soft Japanese soufflé cheesecake baked to an even golden dome—ideal for intimate tea tables and refined gifting.',
    portion: 'Whole Cake · 500 g (4–6 Serves)',
    priceLabel: 'Pre-Order · Enquire',
    image: wholeSouffleImg,
    tastingNotes: ['500 g Whole Dome', 'Feather-Light Crumb', 'Snow Sugar'],
    ingredients: ['Whipped Meringue', 'Cream Cheese', 'Fresh Milk', 'Cultured Butter', 'Garden Mint'],
    craftFocus: 'Gentle dome rise with zero surface cracks.',
    sceneFrame: 202,
  },
  {
    id: 'whole-hazelnut-caramel',
    number: '19',
    name: 'Hazelnut Caramel Cheesecake – 800 g',
    category: 'whole-cakes',
    categoryLabel: 'Whole Cake Collection',
    shortDescription:
      'Showstopping 800 g whole cheesecake crowned with toasted hazelnuts, caramel drips, and chocolate.',
    longDescription:
      'An architectural 800 g centerpiece draped in cascading amber caramel, studded generously with whole and crushed roasted hazelnuts.',
    portion: 'Whole Cake · 800 g (6–8 Serves)',
    priceLabel: 'Pre-Order · Enquire',
    image: wholeHazelnutImg,
    tastingNotes: ['800 g Whole Cake', 'Amber Caramel Drips', 'Roasted Hazelnuts'],
    ingredients: ['Piedmont Hazelnuts', 'Salted Caramel', 'Cream Cheese', 'Dark Chocolate', 'Biscuit Crust'],
    craftFocus: 'Hand-dripped caramel skirt and roasted nut crown.',
    sceneFrame: 202,
  },
  {
    id: 'whole-burnt-basque',
    number: '20',
    name: 'Burnt Basque Cheesecake – 750 g',
    category: 'whole-cakes',
    categoryLabel: 'Whole Cake Collection',
    shortDescription:
      'Rustic 750 g whole Basque cheesecake baked in parchment with signature caramelised crust.',
    longDescription:
      'Presented in signature crinkle parchment with a deeply caramelised mahogany top and lush, spoonable vanilla-custard interior.',
    portion: 'Whole Cake · 750 g (6–8 Serves)',
    priceLabel: 'Pre-Order · Enquire',
    image: basqueCheesecakeImg,
    tastingNotes: ['750 g Rustic Whole', 'Parchment Finish', 'Creamy Center'],
    ingredients: ['Cream Cheese', 'Heavy Cream', 'Free-Range Eggs', 'Raw Sugar', 'Vanilla Bean'],
    craftFocus: 'Authentic blistered parchment baking technique.',
    sceneFrame: 235,
  },
  {
    id: 'whole-lemon-tart',
    number: '21',
    name: 'Lemon Tart – Whole',
    category: 'whole-cakes',
    categoryLabel: 'Whole Cake Collection',
    shortDescription:
      'Complete fluted artisan lemon tart crowned with a constellation of torched meringue peaks.',
    longDescription:
      'A crisp golden pastry ring filled edge-to-edge with vibrant lemon curd and adorned with dozens of hand-piped, gently torched meringue peaks.',
    portion: 'Whole Tart · 650 g (6–8 Serves)',
    priceLabel: 'Pre-Order · Enquire',
    image: wholeLemonTartImg,
    tastingNotes: ['Fluted Pastry Shell', 'Zesty Lemon Curd', 'Torched Meringue'],
    ingredients: ['Fresh Lemons', 'Cultured Butter', 'Swiss Meringue', 'Almond Pastry', 'Lemon Zest'],
    craftFocus: 'Symmetrical hand-piped meringue crown.',
    sceneFrame: 202,
  },

  // SCENE 07 — GIFT HAMPERS (Product 22)
  {
    id: 'easter-gift-hamper',
    number: '22',
    name: 'Easter Gift Hamper',
    category: 'gift-hampers',
    categoryLabel: 'Signature Gift Presentation',
    shortDescription:
      'Curated forest-green and champagne-gold keepsake hamper filled with La Felicità homemade delicacies.',
    longDescription:
      'Thoughtfully curated for joyful gifting: combines miniature artisan cheesecakes, buttery shortbread, savoury garlic swirls, hand-crafted chocolates, and a personalised wax-sealed greeting card.',
    portion: 'Curated Keepsake Box · Customisable',
    priceLabel: 'Seasonal Edition · Enquire',
    image: grandFinaleImg,
    tastingNotes: ['Keepsake Presentation', 'Assorted Signatures', 'Custom Ribbon Note'],
    ingredients: ['Signature Mini Cheesecakes', 'Artisan Shortbread', 'Garlic Swirls', 'Couverture Chocolates', 'Gift Ribbon'],
    craftFocus: 'Hand-packed in forest green and champagne gold presentation.',
    sceneFrame: 235,
  },
];

export const CATEGORY_FILTERS: { id: 'all' | ProductCategory; label: string; count: number }[] = [
  { id: 'all', label: 'All Creations', count: BAKERY_PRODUCTS.length },
  { id: 'cheesecakes', label: 'Signature Cheesecakes', count: 9 },
  { id: 'desserts', label: 'Dessert Collection', count: 5 },
  { id: 'bakery', label: 'Bakery Collection', count: 2 },
  { id: 'whole-cakes', label: 'Whole Cakes', count: 5 },
  { id: 'gift-hampers', label: 'Gift Hampers', count: 1 },
];

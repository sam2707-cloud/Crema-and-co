import { MenuItem, GalleryItem } from '../types';
import { ASSETS } from './assets';

export const MENU_CATEGORIES = [
  { id: 'all', label: 'All Items' },
  { id: 'hot-brew', label: 'Hot Brew' },
  { id: 'signature-latte', label: 'Signature Latte' },
  { id: 'over-ice', label: 'Over Ice' },
  { id: 'frappes', label: 'Frappes' },
  { id: 'brownies', label: 'Brownies' },
  { id: 'cookies', label: 'Cookies' },
  { id: 'cupcakes', label: 'Cupcakes' },
  { id: 'cake-slices', label: 'Cake Slices' },
  { id: 'add-ons', label: 'Add Ons' },
] as const;

export const MENU_ITEMS: MenuItem[] = [
  // HOT BREW
  {
    id: 'hb-1',
    name: 'Espresso',
    category: 'hot-brew',
    categoryName: 'Hot Brew',
    regularPrice: 220,
    description: 'A concentrated shot of rich, full-bodied specialty espresso with golden crema.',
    isSignature: false,
    tags: ['Hot', 'Pure Coffee']
  },
  {
    id: 'hb-2',
    name: 'Double Espresso',
    category: 'hot-brew',
    categoryName: 'Hot Brew',
    regularPrice: 260,
    description: 'Double shot of our signature house blend with deep chocolate and nutty tasting notes.',
    isSignature: false,
    tags: ['Hot', 'Strong']
  },
  {
    id: 'hb-3',
    name: 'Americano',
    category: 'hot-brew',
    categoryName: 'Hot Brew',
    regularPrice: 240,
    largePrice: 340,
    description: 'Rich espresso poured over hot filtered water for a smooth, aromatic cup.',
    isSignature: false,
    tags: ['Hot', 'Classic']
  },
  {
    id: 'hb-4',
    name: 'Cappuccino',
    category: 'hot-brew',
    categoryName: 'Hot Brew',
    regularPrice: 300,
    largePrice: 400,
    description: 'Equal parts espresso, silky steamed milk, and a dense cloud of microfoam.',
    isSignature: false,
    isPopular: true,
    tags: ['Hot', 'Popular']
  },
  {
    id: 'hb-5',
    name: 'Café Latte',
    category: 'hot-brew',
    categoryName: 'Hot Brew',
    regularPrice: 300,
    largePrice: 400,
    image: ASSETS.heroLatteArt,
    description: 'Espresso enveloped in steamed textured whole milk with delicate artisanal latte art.',
    isSignature: true,
    isPopular: true,
    tags: ['Hot', 'House Favorite']
  },
  {
    id: 'hb-6',
    name: 'Flat White',
    category: 'hot-brew',
    categoryName: 'Hot Brew',
    regularPrice: 300,
    largePrice: 400,
    description: 'Velvety micro-foam poured over a bold double ristretto.',
    isSignature: false,
    tags: ['Hot', 'Silky']
  },
  {
    id: 'hb-7',
    name: 'Hot Chocolate',
    category: 'hot-brew',
    categoryName: 'Hot Brew',
    regularPrice: 390,
    largePrice: 490,
    description: 'Luxurious molten cocoa steamed with creamy milk and topped with soft foam.',
    isSignature: false,
    tags: ['Hot', 'Comfort']
  },
  {
    id: 'hb-8',
    name: 'White Hot Chocolate',
    category: 'hot-brew',
    categoryName: 'Hot Brew',
    regularPrice: 390,
    largePrice: 490,
    description: 'Sweet, decadent melted white chocolate ganache with steamed milk.',
    isSignature: false,
    tags: ['Hot', 'Sweet']
  },
  {
    id: 'hb-9',
    name: 'Marble Hot Chocolate',
    category: 'hot-brew',
    categoryName: 'Hot Brew',
    regularPrice: 390,
    largePrice: 490,
    description: 'A swirling duo of dark and white chocolates blended to velvety perfection.',
    isSignature: true,
    tags: ['Hot', 'Indulgent']
  },

  // SIGNATURE LATTE
  {
    id: 'sl-1',
    name: 'White Mocha',
    category: 'signature-latte',
    categoryName: 'Signature Latte',
    regularPrice: 420,
    largePrice: 520,
    description: 'Signature espresso blended with rich white chocolate and velvety steamed milk.',
    isSignature: true,
    isPopular: true,
    tags: ['Hot', 'Signature']
  },
  {
    id: 'sl-2',
    name: 'Dark Mocha',
    category: 'signature-latte',
    categoryName: 'Signature Latte',
    regularPrice: 420,
    largePrice: 520,
    description: 'Bittersweet dark cocoa paired with robust espresso and creamy microfoam.',
    isSignature: true,
    tags: ['Hot', 'Rich']
  },
  {
    id: 'sl-3',
    name: 'Caramel Latte',
    category: 'signature-latte',
    categoryName: 'Signature Latte',
    regularPrice: 390,
    largePrice: 490,
    description: 'Artisan espresso infused with buttery golden caramel syrup and steamed milk.',
    isSignature: false,
    isPopular: true,
    tags: ['Hot', 'Sweet']
  },
  {
    id: 'sl-4',
    name: 'Salted Caramel Latte',
    category: 'signature-latte',
    categoryName: 'Signature Latte',
    regularPrice: 390,
    largePrice: 490,
    description: 'A harmonious blend of slow-cooked caramel with a pinch of sea salt and rich espresso.',
    isSignature: true,
    isPopular: true,
    tags: ['Hot', 'Must Try']
  },
  {
    id: 'sl-5',
    name: 'Hazelnut Latte',
    category: 'signature-latte',
    categoryName: 'Signature Latte',
    regularPrice: 390,
    largePrice: 490,
    description: 'Fragrant toasted hazelnut notes smoothly integrated with velvety espresso and milk.',
    isSignature: false,
    tags: ['Hot', 'Nutty']
  },
  {
    id: 'sl-6',
    name: 'Vanilla Latte',
    category: 'signature-latte',
    categoryName: 'Signature Latte',
    regularPrice: 390,
    largePrice: 490,
    description: 'Pure aromatic Madagascar vanilla syrup folded into espresso and hot milk.',
    isSignature: false,
    tags: ['Hot', 'Aromatic']
  },
  {
    id: 'sl-7',
    name: 'Brown Sugar Latte',
    category: 'signature-latte',
    categoryName: 'Signature Latte',
    regularPrice: 390,
    largePrice: 490,
    description: 'Caramelized brown cane sugar melted with bold espresso and creamy texture.',
    isSignature: true,
    tags: ['Hot', 'Signature']
  },

  // OVER ICE
  {
    id: 'oi-1',
    name: 'Iced Americano',
    category: 'over-ice',
    categoryName: 'Over Ice',
    regularPrice: 270,
    largePrice: 370,
    description: 'Double espresso shots poured over crystal ice and crisp chilled water.',
    isSignature: false,
    tags: ['Iced', 'Refreshing']
  },
  {
    id: 'oi-2',
    name: 'Iced Latte',
    category: 'over-ice',
    categoryName: 'Over Ice',
    regularPrice: 330,
    largePrice: 430,
    image: ASSETS.icedEspressoCup,
    description: 'Layered freshly pulled espresso floating over cold fresh milk and ice cubes.',
    isSignature: true,
    isPopular: true,
    tags: ['Iced', 'Top Seller']
  },
  {
    id: 'oi-3',
    name: 'Iced Cappuccino',
    category: 'over-ice',
    categoryName: 'Over Ice',
    regularPrice: 330,
    largePrice: 430,
    description: 'Chilled espresso and milk crowned with a fluffy dome of cold milk froth.',
    isSignature: false,
    tags: ['Iced', 'Frothy']
  },
  {
    id: 'oi-4',
    name: 'Iced White Mocha',
    category: 'over-ice',
    categoryName: 'Over Ice',
    regularPrice: 450,
    largePrice: 550,
    description: 'Sweet creamy white mocha syrup shaken with espresso, fresh milk, and ice.',
    isSignature: false,
    tags: ['Iced', 'Creamy']
  },
  {
    id: 'oi-5',
    name: 'Iced Dark Mocha',
    category: 'over-ice',
    categoryName: 'Over Ice',
    regularPrice: 450,
    largePrice: 550,
    description: 'Decadent dark chocolate ganache, iced espresso, and chilled milk.',
    isSignature: false,
    tags: ['Iced', 'Rich']
  },
  {
    id: 'oi-6',
    name: 'Iced Caramel Latte',
    category: 'over-ice',
    categoryName: 'Over Ice',
    regularPrice: 420,
    largePrice: 520,
    description: 'Golden caramel ribbon swirls through iced espresso and farm-fresh milk.',
    isSignature: false,
    isPopular: true,
    tags: ['Iced', 'Sweet']
  },
  {
    id: 'oi-7',
    name: 'Iced Salted Caramel Latte',
    category: 'over-ice',
    categoryName: 'Over Ice',
    regularPrice: 420,
    largePrice: 520,
    description: 'The cafe favorite: sea salted caramel infused with cold brew espresso and milk.',
    isSignature: true,
    isPopular: true,
    tags: ['Iced', 'Signature']
  },
  {
    id: 'oi-8',
    name: 'Iced Hazelnut Latte',
    category: 'over-ice',
    categoryName: 'Over Ice',
    regularPrice: 420,
    largePrice: 520,
    description: 'Toasted hazelnut syrup layered with iced coffee and cold milk.',
    isSignature: false,
    tags: ['Iced', 'Nutty']
  },
  {
    id: 'oi-9',
    name: 'Iced Vanilla Latte',
    category: 'over-ice',
    categoryName: 'Over Ice',
    regularPrice: 420,
    largePrice: 520,
    description: 'Chilled milk and aromatic vanilla bean syrup topped with smooth espresso.',
    isSignature: false,
    tags: ['Iced', 'Smooth']
  },

  // FRAPPES
  {
    id: 'fr-1',
    name: 'Chocolate Frappe',
    category: 'frappes',
    categoryName: 'Frappes',
    regularPrice: 480,
    largePrice: 580,
    image: ASSETS.chocolateFrappe,
    description: 'Thick blended cocoa frappe with ice cream base, chocolate drizzle, and whipped cream.',
    isSignature: true,
    isPopular: true,
    tags: ['Blended', 'Indulgent']
  },
  {
    id: 'fr-2',
    name: 'Oreo Frappe',
    category: 'frappes',
    categoryName: 'Frappes',
    regularPrice: 480,
    largePrice: 580,
    description: 'Crushed Oreo cookies blended with creamy vanilla shake base and chocolate drizzle.',
    isSignature: false,
    isPopular: true,
    tags: ['Blended', 'Cookies & Cream']
  },
  {
    id: 'fr-3',
    name: 'Brownie Frappe',
    category: 'frappes',
    categoryName: 'Frappes',
    regularPrice: 480,
    largePrice: 580,
    description: 'House-baked fudge brownie blended into a rich chocolate coffee frappe.',
    isSignature: true,
    tags: ['Blended', 'Signature']
  },

  // BROWNIES
  {
    id: 'br-1',
    name: 'Chocolate Brownie',
    category: 'brownies',
    categoryName: 'Brownies',
    singlePrice: 140,
    description: 'Classic dense, fudgy chocolate square baked fresh with real dark chocolate.',
    isSignature: false,
    isPopular: true,
    tags: ['Baked Fresh', 'Fudgy']
  },
  {
    id: 'br-2',
    name: 'Red Velvet Cheesecake Brownie',
    category: 'brownies',
    categoryName: 'Brownies',
    singlePrice: 180,
    description: 'Vibrant red velvet cocoa batter swirled with a rich baked vanilla cream cheese ribbon.',
    isSignature: true,
    isPopular: true,
    tags: ['Artisanal', 'Bestseller']
  },
  {
    id: 'br-3',
    name: 'Chocolate Cheesecake Brownie',
    category: 'brownies',
    categoryName: 'Brownies',
    singlePrice: 180,
    description: 'Rich dark chocolate brownie marbled with tangy New York style baked cheesecake.',
    isSignature: false,
    tags: ['Marbled', 'Creamy']
  },
  {
    id: 'br-4',
    name: 'Salted Caramel Cornflakes Brownie',
    category: 'brownies',
    categoryName: 'Brownies',
    singlePrice: 180,
    description: 'Gourmet fudge brownie crowned with crunchy salted caramel coated cornflake crisps.',
    isSignature: true,
    tags: ['Crunchy', 'Signature']
  },

  // COOKIES
  {
    id: 'ck-1',
    name: 'Chocolate chip cookies',
    category: 'cookies',
    categoryName: 'Cookies',
    singlePrice: 140,
    image: ASSETS.heroLatteArt,
    description: 'Golden, chewy-centered artisanal cookie packed with Belgian chocolate chunks and sea salt.',
    isSignature: false,
    isPopular: true,
    tags: ['Chewy', 'Classic']
  },
  {
    id: 'ck-2',
    name: 'Oatmeal chocolate chip cookies',
    category: 'cookies',
    categoryName: 'Cookies',
    singlePrice: 150,
    description: 'Hearty rolled oats with cinnamon hints and generous melted chocolate chips.',
    isSignature: false,
    tags: ['Oatmeal', 'Rustic']
  },
  {
    id: 'ck-3',
    name: 'Red velvet with white chocolate chips',
    category: 'cookies',
    categoryName: 'Cookies',
    singlePrice: 150,
    description: 'Ruby-red soft baked cookie studded with creamy white chocolate morsels.',
    isSignature: false,
    tags: ['Red Velvet', 'Sweet']
  },
  {
    id: 'ck-4',
    name: 'Matcha cookies',
    category: 'cookies',
    categoryName: 'Cookies',
    singlePrice: 150,
    description: 'Authentic Japanese green tea matcha cookie with delicate earthy floral balance.',
    isSignature: true,
    tags: ['Matcha', 'Unique']
  },
  {
    id: 'ck-5',
    name: 'Red velvet with cream cheese',
    category: 'cookies',
    categoryName: 'Cookies',
    singlePrice: 165,
    description: 'Gourmet red velvet cookie stuffed with a molten center of sweetened cream cheese.',
    isSignature: true,
    isPopular: true,
    tags: ['Stuffed', 'Decadent']
  },
  {
    id: 'ck-6',
    name: 'Chocolate hazelnut with nutella',
    category: 'cookies',
    categoryName: 'Cookies',
    singlePrice: 165,
    description: 'Deep cocoa cookie dough loaded with roasted hazelnuts and a gooey Nutella core.',
    isSignature: true,
    tags: ['Nutella', 'Gooey']
  },

  // CUPCAKES
  {
    id: 'cp-1',
    name: 'Chocolate Caramel',
    category: 'cupcakes',
    categoryName: 'Cupcakes',
    singlePrice: 210,
    description: 'Moist cocoa sponge filled with caramel and topped with caramel buttercream.',
    isSignature: false,
    tags: ['Cupcake', 'Sweet']
  },
  {
    id: 'cp-2',
    name: 'Biscoff Cupcake',
    category: 'cupcakes',
    categoryName: 'Cupcakes',
    singlePrice: 210,
    description: 'Speculoos spiced sponge infused with Lotus Biscoff spread and crushed biscuit.',
    isSignature: true,
    isPopular: true,
    tags: ['Lotus Biscoff', 'Signature']
  },
  {
    id: 'cp-3',
    name: 'Nutella Cupcake',
    category: 'cupcakes',
    categoryName: 'Cupcakes',
    singlePrice: 210,
    description: 'Soft vanilla or chocolate base crowned with a swirl of whipped Nutella frosting.',
    isSignature: false,
    tags: ['Nutella', 'Creamy']
  },
  {
    id: 'cp-4',
    name: 'Malteser Cupcake',
    category: 'cupcakes',
    categoryName: 'Cupcakes',
    singlePrice: 210,
    description: 'Malted chocolate cake frosted with malted cream and crunchy Maltesers.',
    isSignature: false,
    tags: ['Malteser', 'Crunchy']
  },
  {
    id: 'cp-5',
    name: 'PB&J Cupcake',
    category: 'cupcakes',
    categoryName: 'Cupcakes',
    singlePrice: 210,
    description: 'Peanut butter infused crumb filled with tart berry jam and peanut buttercream.',
    isSignature: false,
    tags: ['PB&J', 'Nostalgic']
  },
  {
    id: 'cp-6',
    name: 'Lemon blueberry',
    category: 'cupcakes',
    categoryName: 'Cupcakes',
    singlePrice: 210,
    description: 'Zesty lemon sponge with wild blueberries and lemon curd cream.',
    isSignature: false,
    tags: ['Fruity', 'Zesty']
  },
  {
    id: 'cp-7',
    name: 'Strawberry Cupcake',
    category: 'cupcakes',
    categoryName: 'Cupcakes',
    singlePrice: 190,
    description: 'Delicate strawberry sponge topped with pink strawberry buttercream.',
    isSignature: false,
    tags: ['Berry', 'Light']
  },

  // CAKE SLICES
  {
    id: 'cs-1',
    name: 'Fudge Cake',
    category: 'cake-slices',
    categoryName: 'Cake Slices',
    singlePrice: 350,
    description: 'Layers of moist chocolate cake smothered in rich, glossy dark chocolate fudge ganache.',
    isSignature: false,
    isPopular: true,
    tags: ['Layer Cake', 'Chocolate']
  },
  {
    id: 'cs-2',
    name: 'Banana Caramel Cake',
    category: 'cake-slices',
    categoryName: 'Cake Slices',
    singlePrice: 130,
    description: 'Naturally sweet fresh banana cake drizzled with warm amber caramel.',
    isSignature: false,
    tags: ['Banana', 'Warm']
  },
  {
    id: 'cs-3',
    name: 'Classic cheesecake',
    category: 'cake-slices',
    categoryName: 'Cake Slices',
    singlePrice: 340,
    description: 'Smooth, creamy baked New York style cheesecake on a buttery graham biscuit crust.',
    isSignature: false,
    tags: ['Classic', 'Creamy']
  },
  {
    id: 'cs-4',
    name: 'Blueberry Cheesecake',
    category: 'cake-slices',
    categoryName: 'Cake Slices',
    singlePrice: 390,
    description: 'Velvety cheesecake layered over biscuit crust and crowned with sweet blueberry coulis.',
    isSignature: true,
    isPopular: true,
    tags: ['Bestseller', 'Cheesecake']
  },
  {
    id: 'cs-5',
    name: 'Strawberry Cheesecake',
    category: 'cake-slices',
    categoryName: 'Cake Slices',
    singlePrice: 390,
    description: 'Rich cream cheese cake topped with handmade strawberry compote.',
    isSignature: false,
    tags: ['Fruity', 'Cheesecake']
  },
  {
    id: 'cs-6',
    name: 'Nutella Rocher Cheesecake',
    category: 'cake-slices',
    categoryName: 'Cake Slices',
    singlePrice: 390,
    description: 'Hazelnut cheesecake swirled with Nutella and topped with crushed Ferrero Rocher.',
    isSignature: true,
    tags: ['Nutella', 'Rocher']
  },
  {
    id: 'cs-7',
    name: 'Oreo Cheesecake',
    category: 'cake-slices',
    categoryName: 'Cake Slices',
    singlePrice: 390,
    description: 'Baked cream cheese infused with chopped Oreo cookies over a dark cookie base.',
    isSignature: false,
    tags: ['Oreo', 'Popular']
  },
  {
    id: 'cs-8',
    name: 'Biscoff Cheesecake',
    category: 'cake-slices',
    categoryName: 'Cake Slices',
    singlePrice: 390,
    description: 'Decadent cheesecake smothered in melted Lotus Biscoff spread and biscuit crumb.',
    isSignature: true,
    isPopular: true,
    tags: ['Biscoff', 'Signature']
  },

  // ADD ONS
  {
    id: 'ao-1',
    name: 'Extra Shot',
    category: 'add-ons',
    categoryName: 'Add Ons',
    singlePrice: 80,
    description: 'Add an extra shot of specialty espresso to any beverage.',
    tags: ['Customization']
  },
  {
    id: 'ao-2',
    name: 'Extra Syrup',
    category: 'add-ons',
    categoryName: 'Add Ons',
    singlePrice: 80,
    description: 'Choose Caramel, Vanilla, Hazelnut, Salted Caramel, or Brown Sugar.',
    tags: ['Flavor']
  },
  {
    id: 'ao-3',
    name: 'Add Icecream',
    category: 'add-ons',
    categoryName: 'Add Ons',
    singlePrice: 80,
    description: 'A scoop of creamy vanilla ice cream on top of your drink or dessert.',
    tags: ['Indulgence']
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-1',
    title: 'Signature Latte Art & Chocolate Chip Cookie',
    category: 'coffee',
    image: ASSETS.heroLatteArt,
    caption: 'Velvety microfoam latte art in our signature Crema & Co. pastel blue cup, served with fresh sea salt chocolate chip cookie.'
  },
  {
    id: 'g-2',
    title: 'Iced Espresso Latte on Gulshan Deck',
    category: 'drinks',
    image: ASSETS.icedEspressoCup,
    caption: 'Cold layered espresso over farm fresh milk and crystal ice with our custom Crema & Co. cup in Gulshan, Dhaka.'
  },
  {
    id: 'g-3',
    title: 'Rich Blended Chocolate Frappe',
    category: 'drinks',
    image: ASSETS.chocolateFrappe,
    caption: 'Decadent chocolate brownie frappe with premium cocoa, thick whipped cream, and chocolate drizzle.'
  },
  {
    id: 'g-4',
    title: 'Official Coffee Menu Board',
    category: 'coffee',
    image: ASSETS.coffeeMenuBoard,
    caption: 'The authentic Crema & Co. coffee menu board detailing Hot Brew, Signature Latte, Over Ice, and Frappes.'
  },
  {
    id: 'g-5',
    title: 'Official Dessert & Bakery Menu Board',
    category: 'bakery',
    image: ASSETS.dessertMenuBoard,
    caption: 'The authentic Crema & Co. dessert menu board featuring Brownies, Cookies, Cupcakes, and Cake Slices.'
  },
  {
    id: 'g-6',
    title: 'Crema & Co. Brand Emblem',
    category: 'ambiance',
    image: ASSETS.cremaLogo,
    caption: 'Our signature pastel sky-blue and cursive script brand emblem at Level 3, Hena Suvastu Skyline.'
  }
];

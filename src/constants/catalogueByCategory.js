import image1001 from "./images/IMG-20250123-WA0004.jpg";
import image1002 from "./images/IMG-20250123-WA0005.jpg";
import image1003 from "./images/IMG-20250123-WA0006.jpg";
import image1004 from "./images/IMG-20250123-WA0013.jpg";
import image1005 from "./images/IMG-20250123-WA0000.jpg";
import image1006 from "./images/IMG-20250123-WA0001.jpg";
import image1007 from "./images/IMG-20250123-WA0024.jpg";
import image1008 from "./images/IMG-20250217-WA0025.jpg";
import image1009 from "./images/IMG-20250217-WA0026.jpg";
import image1010 from "./images/IMG-20250123-WA0007.jpg";
import image1011 from "./images/IMG-20250123-WA0008.jpg";
import image1012 from "./images/IMG-20250123-WA0009.jpg";
import image1013 from "./images/IMG-20250123-WA0010.jpg";
import image1014 from "./images/IMG-20250123-WA0012.jpg";
import image1015 from "./images/IMG-20250123-WA0014.jpg";
import image1016 from "./images/IMG-20250123-WA0003.jpg";
import image1017 from "./images/IMG-20250123-WA0016.jpg";
import image1018 from "./images/IMG-20250123-WA0017.jpg";
import image1019 from "./images/IMG-20250123-WA0018.jpg";
import image1020 from "./images/IMG-20250123-WA0019.jpg";
import image1021 from "./images/IMG-20250123-WA0020.jpg";
import image1022 from "./images/catalogue-additions/G1L1022.jpg";
import image1023 from "./images/IMG-20250123-WA0023.jpg";
import image1024 from "./images/IMG-20250217-WA0027.jpg";
import image1025 from "./images/IMG-20250217-WA0031.jpg";
import image1026 from "./images/IMG-20250217-WA0032.jpg";
import image1027 from "./images/IMG-20250217-WA0028.jpg";
import image1028 from "./images/IMG-20250217-WA0029.jpg";
import image1029 from "./images/IMG-20250217-WA0030.jpg";
import image1030 from "./images/IMG-20250217-WA0033.jpg";
import image1031 from "./images/IMG-20250217-WA0034.jpg";
import newImage1031 from "./images/catalogue-additions/GP1031.jpg";
import image1032 from "./images/catalogue-additions/GP1032.jpg";
import image1033 from "./images/catalogue-additions/GP1033.jpg";
import image1034 from "./images/catalogue-additions/GP1034.jpg";
import image1035 from "./images/catalogue-additions/GP1035.jpg";
import image1036 from "./images/IMG-20250123-WA0022.jpg";

const product = (id, image) => ({ id, name: id, image });

export const shoppingAndGrocery = [
  product("GP1001", image1001),
  product("GP1002", image1002),
  product("GP1003", image1003),
  product("GP1018", image1018),
  product("GP1016", image1016),
  product("GP1019", image1019),
  product("G1L1022", image1022)
];

export const giftAndDesigner = [
  product("GP1005", image1005),
  product("GP1006", image1006),
  product("GP1004", image1004),
  product("GP1023", image1023),
  product("G1L1024", image1024),
];

export const officeAndLaptop = [
  product("GP1007", image1007),
  product("GP1008", image1008),
  product("GP1009", image1009),
  product("GP1015", image1015),
];

export const documentFolders = [
  product("GP1017", image1017),
  product("GP1010", image1010),
  product("G1K1011", image1011),
  product("G1K1012", image1012),
  product("GP1013", image1013),
  product("GP1030", image1030),
  product("GP1031", image1031),
];

export const sideBags = [
  product("GP1014", image1014),
  product("GP1027", image1027),
  product("GP1031", newImage1031),
  product("GP1028", image1028),
  product("GP1029", image1029),
];

export const transparentGiftBags = [
  product("GP1026", image1026),
  product("G1L1025", image1025),
];

export const goldenArtTotes = [
  product("GP1021", image1021),
  product("GP1020", image1020),
  product("GP1022", image1036),
];

export const waterBottleCovers = [
  product("GP1032", image1032),
  product("GP1035", image1035),
];

export const jutePotli = [
  product("GP1033", image1033),
  product("GP1034", image1034),
];

export const catalogueCategories = [
  {
    id: "shopping",
    noun: "jute shopping bag",
    label: "Shopping & grocery",
    description: "Reusable everyday carry",
    products: shoppingAndGrocery,
  },
  {
    id: "gift",
    noun: "designer jute gift bag",
    label: "Gift & designer",
    description: "Colourful thoughtful carry",
    products: giftAndDesigner,
  },
  {
    id: "office",
    noun: "jute office bag",
    label: "Office & laptop",
    description: "Smart workday companions",
    products: officeAndLaptop,
  },
  {
    id: "document",
    noun: "jute document folder",
    label: "Document folders",
    description: "Neat, practical carry",
    products: documentFolders,
  },
  {
    id: "golden",
    noun: "jute art tote bag",
    label: "Golden art",
    description: "Statement pieces",
    products: goldenArtTotes,
  },
  {
    id: "transparent",
    noun: "transparent jute gift bag",
    label: "Transparent gift",
    description: "See-through, ready to go",
    products: transparentGiftBags,
  },
  {
    id: "side",
    noun: "jute side bag",
    label: "Side bags",
    description: "Light, easy, hands-free",
    products: sideBags,
  },
  {
    id: "water",
    noun: "jute bottle cover",
    label: "Bottle covers",
    description: "Carry your bottle",
    products: waterBottleCovers,
  },
  {
    id: "potli",
    noun: "jute potli bag",
    label: "Jute potli",
    description: "Small bags, special moments",
    products: jutePotli,
  },
];

export const allCatalogueProducts = catalogueCategories.flatMap(
  ({ id, noun, products }) => products.map((item) => ({ ...item, category: id, noun })),
);

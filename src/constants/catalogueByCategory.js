import { categories } from "./categories";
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

// detail: short description of the design, used for image text and category pages.
const product = (id, image, detail) => ({ id, name: id, image, detail });

export const shoppingAndGrocery = [
  product("GP1001", image1001, "Mushroom print tote with long handles"),
  product("GP1002", image1002, "Butterfly print tote with long handles"),
  product("GP1003", image1003, "Om print tote with patterned side panels"),
  product("GP1018", image1018, "Plain natural bag with rope-style handles"),
  product("GP1016", image1016, "Natural bag with dark trim"),
  product("GP1019", image1019, "Plain light natural bag"),
  product("G1L1022", image1022, "Purple bag with white sun print")
];

export const giftAndDesigner = [
  product("GP1005", image1005, "Red bag with panda print"),
  product("GP1006", image1006, "Yellow bag with blue tassel and patterned border"),
  product("GP1004", image1004, "Yellow bag with decorative handle and border"),
  product("GP1023", image1023, "Red bag with gold elephant print"),
  product("G1L1024", image1024, "Red and natural Christmas print bag"),
];

export const officeAndLaptop = [
  product("GP1007", image1007, "Briefcase with metal clasp"),
  product("GP1008", image1008, "Structured handbag with blue handles"),
  product("GP1009", image1009, "Shoulder bag with front pocket"),
  product("GP1015", image1015, "Flap-over messenger bag with orange panel"),
];

export const documentFolders = [
  product("GP1017", image1017, "Envelope folder with red piping"),
  product("GP1010", image1010, "Button-close folder with woven border"),
  product("G1K1011", image1011, "Book-style folder with woven border"),
  product("G1K1012", image1012, "Slim folder with decorative corner"),
  product("GP1013", image1013, "Fold-out folder with inside pockets"),
  product("GP1030", image1030, "Envelope folder with leaf print and yellow piping"),
  product("GP1031", image1031, "Envelope folder with floral print and green piping"),
];

export const sideBags = [
  product("GP1014", image1014, "Folk print zip-round padfolio with handles"),
  product("GP1027", image1027, "Blue printed work bag with shoulder strap"),
  product("GP1036", newImage1031, "Folk print sling bag with zip pocket"),
  product("GP1028", image1028, "Zip-round padfolio with handles"),
  product("GP1029", image1029, "Two-tone travel holdall with shoulder strap"),
];

export const transparentGiftBags = [
  product("GP1026", image1026, "Clear-front bag with soft handles"),
  product("G1L1025", image1025, "Compact bag with lace-trimmed clear pocket"),
];

export const goldenArtTotes = [
  product("GP1021", image1021, "Black tote with gold fish design"),
  product("GP1020", image1020, "Black tote with gold mandala"),
  product("GP1022", image1036, "Black tote with gold peacock"),
];

export const waterBottleCovers = [
  product("GP1032", image1032, "Plain natural bottle bag"),
  product("GP1035", image1035, "Multicoloured printed bottle bag"),
];

export const jutePotli = [
  product("GP1033", image1033, "Flat drawstring pouch"),
  product("GP1034", image1034, "Rounded drawstring pouch"),
];

const productsByCategory = {
  shopping: shoppingAndGrocery,
  gift: giftAndDesigner,
  office: officeAndLaptop,
  document: documentFolders,
  side: sideBags,
  transparent: transparentGiftBags,
  golden: goldenArtTotes,
  water: waterBottleCovers,
  potli: jutePotli,
};

export const catalogueCategories = categories.map((category) => ({ ...category, products: productsByCategory[category.id] }));

export const allCatalogueProducts = catalogueCategories.flatMap(
  ({ id, noun, products }) => products.map((item) => ({ ...item, category: id, noun })),
);

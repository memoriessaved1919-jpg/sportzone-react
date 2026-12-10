/**
 * VAQTINCHALIK MA'LUMOTLAR (publishing bosqichi)
 * 17-bosqichda (97–99-darslar) backenddagi GET /product/all va
 * GET /product/:id API'lari bilan almashadi va bu fayl o'chiriladi.
 */
import {
  ProductCollection,
  ProductSize,
  ProductStatus,
  ProductType,
} from "../../../lib/enums/product.enum";
import { Product } from "../../../lib/types/product";

const img = (name: string) => `/img/products/${name}.jpg`;

let counter = 0;
const make = (
  productName: string,
  productBrand: string,
  productCollection: ProductCollection,
  productType: ProductType,
  productPrice: number,
  productSize: ProductSize,
  productViews: number,
  images: string[],
  productDesc: string,
  daysAgo: number
): Product => {
  counter += 1;
  const date = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000);
  return {
    _id: `mock${String(counter).padStart(3, "0")}`,
    productStatus: ProductStatus.PROCESS,
    productCollection,
    productType,
    productName,
    productBrand,
    productPrice,
    productLeftCount: 10 + counter,
    productSize,
    productDesc,
    productImages: images.map(img),
    productViews,
    createdAt: date,
    updatedAt: date,
  };
};

const C = ProductCollection;
const T = ProductType;
const S = ProductSize;

export const mockProducts: Product[] = [
  make("Nike Mercurial Vapor 16 Elite", "Nike", C.FOOTBALL, T.SHOES, 189000, S.SIZE_275, 248,
    ["football-boots-red-side", "football-boots-red-pair", "football-boots-red-top"],
    "Lightweight speed boot for firm ground pitches. Thin upper gives close ball touch.", 20),
  make("Nike Mercurial Vapor Blue", "Nike", C.FOOTBALL, T.SHOES, 175000, S.SIZE_265, 121,
    ["football-boots-blue"],
    "Responsive firm ground boot with a grippy textured upper.", 3),
  make("Mercurial Zoom Dream Speed", "Nike", C.FOOTBALL, T.SHOES, 209000, S.SIZE_280, 96,
    ["football-boots-red-zoom", "football-boots-red-tall"],
    "Zoom Air unit in the forefoot for explosive first steps.", 9),
  make("Vapor Flyknit White Gold", "Nike", C.FOOTBALL, T.SHOES, 199000, S.SIZE_260, 87,
    ["football-boots-white-gold", "football-boots-white"],
    "Premium white colourway with gold details.", 14),
  make("Pro Match Football", "Puma", C.FOOTBALL, T.BALL, 59000, S.FREE, 133,
    ["football-ball-puma-pl"],
    "FIFA quality match ball with a bright high-visibility design.", 2),
  make("Champions Final Replica Ball", "Adidas", C.FOOTBALL, T.BALL, 45000, S.FREE, 158,
    ["football-ball-ucl-madrid", "football-ball-ucl-final"],
    "Replica of the final match ball. Machine-stitched for training.", 30),
  make("League Match Ball", "Uhlsport", C.FOOTBALL, T.BALL, 49000, S.FREE, 64,
    ["football-ball-ligue1"],
    "Durable ball for matches and training on natural grass.", 11),
  make("Real Madrid Third Jersey", "Adidas", C.FOOTBALL, T.CLOTHING, 119000, S.M, 176,
    ["jersey-real-madrid"],
    "Breathable club jersey with moisture-wicking fabric.", 6),
  make("Arsenal Home Jersey", "Adidas", C.FOOTBALL, T.CLOTHING, 115000, S.L, 141,
    ["jersey-arsenal"],
    "Classic red home jersey with white sleeves.", 8),
  make("France National Jersey", "Nike", C.FOOTBALL, T.CLOTHING, 109000, S.M, 73,
    ["jersey-france"],
    "National team jersey with a bold diagonal pattern.", 25),
  make("Court Pro Basketball Shoes", "Nike", C.BASKETBALL, T.SHOES, 159000, S.SIZE_280, 112,
    ["basketball-shoes-mint-side", "basketball-shoes-mint"],
    "Low-top court shoe with strong lateral support.", 1),
  make("Indoor Game Basketball", "Spalding", C.BASKETBALL, T.BALL, 69000, S.FREE, 163,
    ["basketball-ball-classic"],
    "Composite leather ball with a soft, grippy feel indoors.", 16),
  make("NBA Official Basketball", "Spalding", C.BASKETBALL, T.BALL, 89000, S.FREE, 139,
    ["basketball-ball-nba"],
    "Official size and weight. Great for indoor and outdoor courts.", 40),
  make("Tiro 24 Training T-Shirt", "Adidas", C.FITNESS, T.CLOTHING, 39000, S.M, 58,
    ["training-tshirt-blue"],
    "Lightweight training top that keeps you dry.", 4),
  make("Adjustable Dumbbell 20kg", "SportZone", C.FITNESS, T.EQUIPMENT, 129000, S.FREE, 142,
    ["dumbbell-chrome", "dumbbell-plates"],
    "Chrome dumbbell set with removable plates up to 20kg.", 12),
  make("Hex Dumbbell Pair 30lb", "SportZone", C.FITNESS, T.EQUIPMENT, 99000, S.FREE, 91,
    ["dumbbell-hex"],
    "Rubber hex heads stop the dumbbells from rolling.", 18),
  make("Pro Staff Tennis Racket", "Wilson", C.TENNIS, T.EQUIPMENT, 249000, S.FREE, 197,
    ["tennis-racket-hand"],
    "Control-focused racket used by advanced players.", 22),
  make("Speed Tennis Racket Set", "Babolat", C.TENNIS, T.EQUIPMENT, 189000, S.FREE, 84,
    ["tennis-racket-ball"],
    "Racket with a tennis ball. Perfect for beginners.", 5),
];

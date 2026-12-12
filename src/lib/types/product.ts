import {
  ProductCollection,
  ProductSize,
  ProductStatus,
  ProductType,
} from "../enums/product.enum";

export interface Product {
  _id: string;
  productStatus: ProductStatus;
  productCollection: ProductCollection;
  productType: ProductType;
  productName: string;
  productBrand?: string;
  productPrice: number;
  productLeftCount: number;
  productDiscount: number;
  productSize: ProductSize;
  productDesc?: string;
  productImages: string[];
  productViews: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductInquiry {
  order: string;
  page: number;
  limit: number;
  productCollection?: ProductCollection;
  productType?: ProductType;
  search?: string;
}

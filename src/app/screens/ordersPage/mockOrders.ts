/**
 * VAQTINCHALIK MA'LUMOTLAR (publishing bosqichi)
 * 19-bosqichda (102–104-darslar) backenddagi GET /order/all API bilan almashadi.
 */
import { OrderStatus } from "../../../lib/enums/order.enum";

export interface MockOrderItem {
  productName: string;
  productImage: string;
  itemPrice: number;
  itemQuantity: number;
}

export interface MockOrder {
  _id: string;
  orderStatus: OrderStatus;
  orderDelivery: number;
  orderItems: MockOrderItem[];
  createdAt: string;
}

const img = (name: string) => `/img/products/${name}.jpg`;

export const mockOrders: MockOrder[] = [
  {
    _id: "ORD-1042",
    orderStatus: OrderStatus.PAUSE,
    orderDelivery: 3000,
    createdAt: "2026-12-10",
    orderItems: [
      {
        productName: "Tiro 24 Training T-Shirt",
        productImage: img("training-tshirt-blue"),
        itemPrice: 39000,
        itemQuantity: 1,
      },
    ],
  },
  {
    _id: "ORD-1041",
    orderStatus: OrderStatus.PAUSE,
    orderDelivery: 0,
    createdAt: "2026-12-09",
    orderItems: [
      {
        productName: "Nike Mercurial Vapor 16 Elite",
        productImage: img("football-boots-red-side"),
        itemPrice: 189000,
        itemQuantity: 1,
      },
      {
        productName: "Pro Match Football",
        productImage: img("football-ball-puma-pl"),
        itemPrice: 59000,
        itemQuantity: 2,
      },
    ],
  },
  {
    _id: "ORD-1038",
    orderStatus: OrderStatus.PROCESS,
    orderDelivery: 0,
    createdAt: "2026-12-05",
    orderItems: [
      {
        productName: "Court Pro Basketball Shoes",
        productImage: img("basketball-shoes-mint-side"),
        itemPrice: 159000,
        itemQuantity: 1,
      },
    ],
  },
  {
    _id: "ORD-1027",
    orderStatus: OrderStatus.FINISH,
    orderDelivery: 0,
    createdAt: "2026-11-21",
    orderItems: [
      {
        productName: "Adjustable Dumbbell 20kg",
        productImage: img("dumbbell-chrome"),
        itemPrice: 129000,
        itemQuantity: 1,
      },
      {
        productName: "Tiro 24 Training T-Shirt",
        productImage: img("training-tshirt-blue"),
        itemPrice: 39000,
        itemQuantity: 2,
      },
    ],
  },
];

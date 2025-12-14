export type Product = {
  id: string;
  name: string;
  image: string;
  price?: number;
  active: boolean;
  shopId: string;
  createdAt: Date;
  updatedAt: Date;
};

export type TryOn = {
  id: string;
  productId: string;
  userId?: string;
  userPhoto: string;
  resultImage: string;
  shared: boolean;
  couponUnlocked: boolean;
  couponCode?: string;
  createdAt: Date;
};

export type Share = {
  id: string;
  tryOnId: string;
  platform: "twitter" | "facebook" | "instagram" | "copy";
  couponUnlocked: boolean;
  createdAt: Date;
};

export type Wallet = {
  id: string;
  shopId: string;
  balance: number;
  currency: "USD";
  transactions: Transaction[];
  createdAt: Date;
  updatedAt: Date;
};

export type Transaction = {
  id: string;
  walletId: string;
  type: "credit" | "debit";
  amount: number;
  description: string;
  tryOnId?: string;
  createdAt: Date;
};

export type TryOnMetrics = {
  totalTryOns: number;
  totalShares: number;
  shareRate: number;
  couponRedemptionRate: number;
  tryOnsPerDay: number[];
  topProducts: Array<{
    productId: string;
    productName: string;
    tryOnCount: number;
  }>;
};

export type WidgetConfig = {
  productId: string;
  productName: string;
  productImage: string;
  enableShare: boolean;
  enableCoupon: boolean;
  couponDiscount?: number;
};

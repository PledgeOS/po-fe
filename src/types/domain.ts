export type UserRole = "customer" | "operator" | "reviewer" | "admin";

export type UserStatus = "active" | "inactive" | "suspended" | "pending_verification";

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  status: UserStatus;
  createdAt: string;
  updatedAt: string;
}

export type CollateralCategory =
  | "electronics"
  | "jewelry"
  | "vehicle"
  | "equipment"
  | "document"
  | "other";

export type CollateralStatus =
  | "draft"
  | "submitted"
  | "appraised"
  | "in_custody"
  | "released"
  | "liquidated";

export interface Collateral {
  id: string;
  ownerId: string;
  category: CollateralCategory;
  title: string;
  description: string;
  estimatedValue: string;
  currency: string;
  status: CollateralStatus;
  createdAt: string;
  updatedAt: string;
}

export type OfferStatus =
  | "draft"
  | "sent"
  | "accepted"
  | "declined"
  | "expired"
  | "withdrawn";

export interface LoanOffer {
  id: string;
  collateralId: string;
  customerId: string;
  operatorId: string;
  principalAmount: string;
  interestRateBps: number;
  feeAmount: string;
  currency: string;
  termDays: number;
  expiresAt?: string;
  status: OfferStatus;
  createdAt: string;
  updatedAt: string;
}

export type LoanStatus =
  | "pending"
  | "funded"
  | "active"
  | "repaid"
  | "defaulted"
  | "cancelled";

export interface Loan {
  id: string;
  offerId: string;
  borrowerId: string;
  lenderId?: string;
  collateralId: string;
  principalAmount: string;
  outstandingAmount: string;
  interestRateBps: number;
  currency: string;
  dueAt?: string;
  status: LoanStatus;
  createdAt: string;
  updatedAt: string;
}

export type PaymentType = "repayment" | "disbursement" | "fee" | "refund";

export type PaymentStatus = "pending" | "processing" | "completed" | "failed" | "cancelled";

export interface Payment {
  id: string;
  loanId: string;
  payerId: string;
  payeeId?: string;
  type: PaymentType;
  status: PaymentStatus;
  amount: string;
  currency: string;
  reference?: string;
  createdAt: string;
  updatedAt: string;
}

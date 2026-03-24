import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Product {
    id: bigint;
    name: string;
    createdBy: Principal;
    commissionPercent: bigint;
    category?: string;
    price: bigint;
}
export interface ProductInput {
    name: string;
    commissionPercent: bigint;
    category?: string;
    price: bigint;
}
export interface CreatorApplication {
    id: bigint;
    submitterPrincipal: Principal;
    instagramHandle: string;
    fullName: string;
    submittedAt: bigint;
    description: string;
    niche: string;
    followerCount: string;
}
export interface BrandSubmission {
    id: bigint;
    submitterPrincipal: Principal;
    submittedAt: bigint;
    commission: string;
    productName: string;
    website: string;
    category: string;
    price: string;
}
export interface Stats {
    totalOrders: bigint;
    totalSales: bigint;
    totalEarnings: bigint;
    totalRevenue: bigint;
}
export interface BrandSubmissionInput {
    commission: string;
    productName: string;
    website: string;
    category: string;
    price: string;
}
export interface CreatorApplicationInput {
    instagramHandle: string;
    fullName: string;
    description: string;
    niche: string;
    followerCount: string;
}
export interface UserProfile {
    userType: UserType;
    principal: Principal;
    name: string;
    email: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export enum UserType {
    creator = "creator",
    brand = "brand"
}
export interface backendInterface {
    addProduct(productInput: ProductInput): Promise<bigint>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    claimFirstAdminRole(): Promise<boolean>;
    createOrUpdateUserProfile(name: string, email: string, userType: UserType): Promise<void>;
    getAllBrandSubmissions(): Promise<Array<BrandSubmission>>;
    getAllCreatorApplications(): Promise<Array<CreatorApplication>>;
    getAllProducts(): Promise<Array<Product>>;
    getAllUserProfiles(): Promise<Array<UserProfile>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCurrentUserProfile(): Promise<UserProfile | null>;
    getProductsByBrand(brandPrincipal: Principal): Promise<Array<Product>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    getUserStats(): Promise<Stats>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    submitBrandProductListing(input: BrandSubmissionInput): Promise<bigint>;
    submitCreatorApplication(input: CreatorApplicationInput): Promise<bigint>;
}

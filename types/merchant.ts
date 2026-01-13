export interface Merchant {
    id : string;
    name: string;
    email: string;
    phone: string;
    isActive : boolean;
    createdAt: string;
    updatedAt:string
}

export interface CreateMerchantInput {
    name:string;
    email:string;
    phone:string;
}
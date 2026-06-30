export interface Iproduct{
     pid: string;
    productImg: string;
    productName: string;
    canReturn: boolean;
    state: "Delivered" | "Dispatch" | "On-Way";
}
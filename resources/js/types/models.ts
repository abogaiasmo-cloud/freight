
/* Pagination */
export interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}
export interface PaginatedResponse<T> {
    data: T[];
    links: PaginationLink[];
    from: number | null;
    to: number | null;
    total: number;
}

/* Base */
export interface BaseModel {
    id: number;
    created_at?: string;
    updated_at?: string;
    deleted_at?: string;
    created_by?: number;
    updated_by?: number;
    email?: string;
    phone?: string;
    address?: string;
}

/* Core Masters */
export interface Customer extends BaseModel {
    customer_name_en: string;
    customer_name_ar?: string;
}

export interface Shipper extends BaseModel {
    shipper_name_en: string;
    shipper_name_ar?: string;
}

export interface Supplier extends BaseModel {
    supplier_name_en: string;
    supplier_name_ar: string;
}

export interface Agent extends BaseModel {
    agent_name_en: string;
    agent_name_ar: string;
}

export interface Line extends BaseModel {
    line_name_ar: string;
    line_name_en: string;

}

export interface Port extends BaseModel {
    port_name_ar: string;
    port_name_en: string;
    country: string;
}

export interface Vessel extends BaseModel {
    vessel_name_ar:string;
    vessel_name_en: string;
}

/* Shipment */
export interface Shipment extends BaseModel {
    master_bill_no: string;
    shipmentType: string;
    shipment_no: string;
    file_no: string;
    mbl_no: string;
    etd: string;
    eta: string;
    container_count: string;
    container_type: string;
    total_weight: string;
    total_volume: string;
    pol: string;
    pod: string;
    pot: string;
    agent?: Agent;
    supplier?: Supplier;
    vessel?: Vessel;
    customer?: Customer;
    shipper?: Shipper;
}

/* HBL */
export interface Container {
    id?: number;
    container_number: string;
    container_type: string;
    container_volume: string;
    container_weight: string;
    goods_desc_ar: string;
    goods_desc_en: string;
    ets: string;
    atd: string;
    eta: string;
    atr: string;

}

export interface HouseBill extends BaseModel {
    hbl_id: number;
    house_bill_no: string;
    delivery_order?: string | null;
    confirmed_at?: string | null;
    goods_desc_ar: string;
    goods_desc_en: string;
    shipment?: Shipment;
    customer?: Customer;
    shipper?: Shipper;
    containers?: Container[];
}

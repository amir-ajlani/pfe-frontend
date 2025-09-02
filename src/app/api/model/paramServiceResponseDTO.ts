export interface ParamServiceResponseDTO {
    id?: number;
    tmCode?: string;
    snCode?: string;
    offre?: string;
    offerType?: ParamServiceResponseDTO.OfferTypeEnum;
    price?: number;
    debit?: string;
}
export namespace ParamServiceResponseDTO {
    export type OfferTypeEnum = 'FIBER' | 'FIXE' | 'BOX' | 'COMBO';
    export const OfferTypeEnum = {
        FIBER: 'FIBER' as OfferTypeEnum,
        FIXE: 'FIXE' as OfferTypeEnum,
        BOX: 'BOX' as OfferTypeEnum
    };
}

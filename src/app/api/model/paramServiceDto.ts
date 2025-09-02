export interface ParamServiceDto {
    type?: ParamServiceDto.TypeEnum;
    offre?: string;
    tmcode?: string;
    sncode?: string;
    prix?: string;
    debit?: string;
}
export namespace ParamServiceDto {
    export type TypeEnum = 'FIBER' | 'FIXE' | 'BOX';
    export const TypeEnum = {
        FIBER: 'FIBER' as TypeEnum,
        FIXE: 'FIXE' as TypeEnum,
        BOX: 'BOX' as TypeEnum
    };
}

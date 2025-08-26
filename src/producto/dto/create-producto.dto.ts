export class CreateProductoDto{
    nombre: string;
    precio: number;
    descripcion?: string;
    imagen?: string
    estado?: boolean;
    categoria: number;
}
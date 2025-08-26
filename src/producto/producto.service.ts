import { Injectable } from "@nestjs/common";
import { Producto } from "./entities/producto.entity";
import { Repository } from "typeorm";
import { InjectRepository } from "@nestjs/typeorm";

@Injectable()
export class ProductoService{
    constructor(
        @InjectRepository(Producto)
        private productoRepository: Repository<Producto>
    ){
    
    }
  
    getListaProducto(){
      // select * from productos
      return this.productoRepository.find()
    }
  
    guardarProducto(datos){
        const prod = this.productoRepository.create(datos);
        return this.productoRepository.save(prod);
    }
  
    getMostrarProducto(id){
  
    }
  
    modificarProducto(id, datos){
  
    }
  
    eliminarProducto(id){
  
    }
}
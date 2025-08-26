import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
} from '@nestjs/common';
import { ProductoService } from './producto.service';
import { CreateProductoDto } from './dto/create-producto.dto';

@Controller()
export class ProductoController {
  constructor(private readonly productoService: ProductoService) {}

  @Get('/producto')
  funListaProductos() {
    return this.productoService.getListaProducto();
  }

  @Post('/producto')
  funGuardarProducto(@Body() datos: CreateProductoDto) {
   
    return this.productoService.guardarProducto(datos);

    // this.productos.push(datos);
    return 'Guardando Producto';
  }

  @Get('/producto/:id')
  funMostrarProducto(@Param('id') id) {
    return 'Mostrando... ' + id;
  }

  @Put('/producto/:id')
  funModificarProducto(@Param('id') id, @Body() datos) {
    console.log(datos);
    return 'Modificar Producto ' + id;
  }

  @Patch('/producto/:id')
  funModificarProducto2(id, @Body() datos) {
    console.log(datos);
    return 'Modificando 2';
  }

  @Delete('/producto/:id')
  funEliminarProducto(@Param('id') id) {
    return 'Eliminando ' + id;
  }
}

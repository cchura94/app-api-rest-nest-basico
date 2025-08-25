import { Body, Controller, Delete, Get, Param, Patch, Post, Put } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {

  productos: any[] = [];

  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get("/producto")
  funListaProductos(){
    return this.productos;
  }

  @Post("/producto")
  funGuardarProducto(@Body() datos){
    console.log(datos);

    this.productos.push(datos);
    return "Guardando Producto";
  }

  @Get("/producto/:id")
  funMostrarProducto(@Param('id') id){
    return "Mostrando... "+id;
  }

  @Put("/producto/:id")
  funModificarProducto(@Param('id') id, @Body() datos){
    console.log(datos)
    return "Modificar Producto "+id;
  }

  @Patch("/producto/:id")
  funModificarProducto2(id, @Body() datos){
    console.log(datos)
    return "Modificando 2";
  }

  @Delete("/producto/:id")
  funEliminarProducto(@Param('id') id){
    return "Eliminando "+id;
  }

}

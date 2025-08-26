import { Body, Controller, Delete, Get, Param, Patch, Post, Put } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {

  productos: any[] = [];

  constructor(private readonly appService: AppService) {}

  
}

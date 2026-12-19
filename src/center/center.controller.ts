import { Body, Controller, Get, Put } from '@nestjs/common';
import { CenterService } from './center.service';
import { UpdateCenterDto } from './dto/update-center.dto';

@Controller('api/center')
export class CenterController {
  constructor(private readonly centerService: CenterService) {}

  @Get()
  getCenter() {
    return this.centerService.getCenter();
  }

  @Put()
  updateCenter(@Body() updateCenterDto: UpdateCenterDto) {
    return this.centerService.updateCenter(updateCenterDto);
  }
}

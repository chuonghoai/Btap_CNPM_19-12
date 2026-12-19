import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { UpdateCenterDto } from './dto/update-center.dto';
import { Center, CenterDocument } from './schemas/center.schema';

@Injectable()
export class CenterService {
  constructor(
    @InjectModel(Center.name)
    private readonly centerModel: Model<CenterDocument>,
  ) {}

  async getCenter(): Promise<CenterDocument> {
    const center = await this.centerModel.findOne().sort({ createdAt: 1 }).exec();
    if (!center) {
      throw new NotFoundException('Không tìm thấy thông tin trung tâm');
    }
    return center;
  }

  async updateCenter(dto: UpdateCenterDto): Promise<CenterDocument> {
    const updateFields: Record<string, unknown> = {};
    if (dto.name !== undefined) updateFields.name = dto.name.trim();
    if (dto.address !== undefined) updateFields.address = dto.address.trim();
    if (dto.phone !== undefined) updateFields.phone = dto.phone.trim();
    if (dto.email !== undefined) updateFields.email = dto.email.trim();

    if (Object.keys(updateFields).length === 0) {
      return this.getCenter();
    }

    const updated = await this.centerModel
      .findOneAndUpdate(
        {},
        { $set: updateFields },
        { returnDocument: 'after', runValidators: true },
      )
      .sort({ createdAt: 1 })
      .exec();

    if (!updated) {
      throw new NotFoundException('Không tìm thấy thông tin trung tâm');
    }
    return updated;
  }
}

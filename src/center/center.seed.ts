import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Center, CenterDocument } from './schemas/center.schema';

export const SEED_CENTER = {
  name: 'Trung tâm Đào tạo Tin học UTE',
  address: '01 Võ Văn Ngân, Phường Linh Chiểu, TP. Thủ Đức, TP. Hồ Chí Minh',
  phone: '028 3896 8641',
  email: 'tuyensinh@utecenter.edu.vn',
};

@Injectable()
export class CenterSeed implements OnModuleInit {
  constructor(
    @InjectModel(Center.name)
    private readonly centerModel: Model<CenterDocument>,
  ) {}

  async onModuleInit(): Promise<void> {
    const count = await this.centerModel.countDocuments().exec();
    if (count === 0) {
      await this.centerModel.create(SEED_CENTER);
      console.log('Seeded default center info into CNPM_19-12.centers');
    }
  }
}

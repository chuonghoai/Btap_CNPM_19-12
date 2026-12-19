import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type CenterDocument = HydratedDocument<Center>;

@Schema({ timestamps: true, collection: 'centers' })
export class Center {
  @Prop({ required: true, trim: true })
  name!: string;

  @Prop({ required: true, trim: true })
  address!: string;

  @Prop({ required: true, trim: true })
  phone!: string;

  @Prop({ required: true, trim: true })
  email!: string;
}

export const CenterSchema = SchemaFactory.createForClass(Center);

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type CourseDocument = HydratedDocument<Course>;

@Schema({ timestamps: true, collection: 'courses' })
export class Course {
  @Prop({ required: true, unique: true, min: 1 })
  id!: number;

  @Prop({ required: true, trim: true })
  courseName!: string;

  @Prop({ required: true, min: 1 })
  duration!: number;

  @Prop({ required: true, min: 0 })
  tuition!: number;

  @Prop({ required: true, trim: true })
  description!: string;

  @Prop({ required: true, default: true })
  status!: boolean;
}

export const CourseSchema = SchemaFactory.createForClass(Course);

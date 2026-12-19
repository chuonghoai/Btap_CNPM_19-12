import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Course, CourseDocument } from './schemas/course.schema';

export const SEED_COURSES = [
  {
    id: 1,
    courseName: 'Lập trình ReactJS từ cơ bản đến nâng cao',
    duration: 48,
    tuition: 4500000,
    description:
      'Xây dựng giao diện web hiện đại với React Hooks, React Router, Redux Toolkit và kết nối REST API.',
    status: true,
  },
  {
    id: 2,
    courseName: 'Lập trình Backend với Node.js và NestJS',
    duration: 54,
    tuition: 5200000,
    description:
      'Thiết kế RESTful API chuẩn kiến trúc module với TypeScript, NestJS, Mongoose và MongoDB.',
    status: true,
  },
  {
    id: 3,
    courseName: 'React Native - Phát triển ứng dụng di động',
    duration: 45,
    tuition: 4800000,
    description:
      'Phát triển ứng dụng iOS và Android đa nền tảng với React Native, Expo và Navigation.',
    status: true,
  },
  {
    id: 4,
    courseName: 'Cơ sở dữ liệu MongoDB chuyên sâu',
    duration: 30,
    tuition: 3200000,
    description:
      'Thiết kế schema NoSQL, indexing, aggregation pipeline và tối ưu hiệu năng truy vấn trên MongoDB Atlas.',
    status: true,
  },
  {
    id: 5,
    courseName: 'Lập trình Python cho Phân tích dữ liệu',
    duration: 40,
    tuition: 4000000,
    description:
      'Làm chủ Python, NumPy, Pandas và Matplotlib để xử lý và trực quan hóa dữ liệu thực tế.',
    status: true,
  },
  {
    id: 6,
    courseName: 'HTML5, CSS3 và JavaScript nền tảng',
    duration: 36,
    tuition: 2800000,
    description:
      'Nền tảng thiết kế web responsive, Flexbox, CSS Grid và JavaScript ES6+ cho người mới bắt đầu.',
    status: true,
  },
  {
    id: 7,
    courseName: 'Kiểm thử phần mềm tự động với Playwright',
    duration: 32,
    tuition: 3600000,
    description:
      'Viết kịch bản kiểm thử end-to-end, kiểm thử API và tích hợp CI/CD cho ứng dụng web.',
    status: false,
  },
  {
    id: 8,
    courseName: 'DevOps cơ bản với Docker và GitHub Actions',
    duration: 36,
    tuition: 4200000,
    description:
      'Đóng gói ứng dụng bằng Docker, quản lý container và tự động hóa triển khai lên cloud.',
    status: false,
  },
];

@Injectable()
export class CoursesSeed implements OnModuleInit {
  constructor(
    @InjectModel(Course.name)
    private readonly courseModel: Model<CourseDocument>,
  ) {}

  async onModuleInit(): Promise<void> {
    const count = await this.courseModel.countDocuments().exec();
    if (count === 0) {
      await this.courseModel.insertMany(SEED_COURSES);
      console.log(
        `Seeded ${SEED_COURSES.length} courses into CNPM_19-12.courses`,
      );
    }
  }
}

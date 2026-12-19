import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { CreateCourseDto } from './dto/create-course.dto';
import { QueryCourseDto } from './dto/query-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { Course, CourseDocument } from './schemas/course.schema';

@Injectable()
export class CoursesService {
  constructor(
    @InjectModel(Course.name)
    private readonly courseModel: Model<CourseDocument>,
  ) {}

  private escapeRegex(text: string): string {
    return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  private parseStatusFilter(query: QueryCourseDto): boolean | undefined {
    const raw = query.status ?? query.open ?? query.isOpen;
    if (raw === undefined || raw.trim() === '') {
      return undefined;
    }

    const normalized = raw.trim().toLowerCase();
    if (['true', '1', 'open'].includes(normalized)) {
      return true;
    }
    if (['false', '0', 'closed'].includes(normalized)) {
      return false;
    }

    throw new BadRequestException(
      `Tham số lọc trạng thái không hợp lệ: "${raw}". Hỗ trợ: true, false, open, closed, 1, 0.`,
    );
  }

  private buildIdFilter(idParam: string): Record<string, unknown> {
    const trimmed = idParam.trim();
    if (/^\d+$/.test(trimmed)) {
      const numericId = Number(trimmed);
      if (numericId >= 1) {
        return { id: numericId };
      }
      throw new BadRequestException(
        `Mã khóa học phải là số nguyên dương: ${idParam}`,
      );
    }

    if (Types.ObjectId.isValid(trimmed)) {
      return { _id: new Types.ObjectId(trimmed) };
    }

    throw new BadRequestException(`Mã khóa học không hợp lệ: ${idParam}`);
  }

  private handleWriteError(error: unknown, courseId?: number): never {
    const err = error as { code?: number };
    if (err?.code === 11000) {
      throw new ConflictException(
        `Khóa học với mã id = ${courseId ?? ''} đã tồn tại`,
      );
    }
    throw error;
  }

  async findAll(query: QueryCourseDto) {
    const filter: Record<string, unknown> = {};
    const status = this.parseStatusFilter(query);
    if (status !== undefined) {
      filter.status = status;
    }

    const data = await this.courseModel
      .find(filter)
      .sort({ id: 1 })
      .exec();

    return {
      total: data.length,
      data,
    };
  }

  async search(query: QueryCourseDto) {
    const keyword = (query.name ?? query.q ?? '').trim();
    const filter: Record<string, unknown> = {};

    if (keyword) {
      filter.courseName = {
        $regex: this.escapeRegex(keyword),
        $options: 'i',
      };
    }

    const status = this.parseStatusFilter(query);
    if (status !== undefined) {
      filter.status = status;
    }

    const data = await this.courseModel
      .find(filter)
      .sort({ id: 1 })
      .exec();

    if (data.length === 0) {
      return {
        keyword,
        total: 0,
        message: keyword
          ? `Không tìm thấy khóa học nào phù hợp với từ khóa "${keyword}"`
          : 'Không tìm thấy khóa học nào phù hợp',
        data: [],
      };
    }

    return {
      keyword,
      total: data.length,
      data,
    };
  }

  async findOne(idParam: string): Promise<CourseDocument> {
    const filter = this.buildIdFilter(idParam);
    const course = await this.courseModel.findOne(filter).exec();
    if (!course) {
      throw new NotFoundException(
        `Không tìm thấy khóa học có mã id = ${idParam}`,
      );
    }
    return course;
  }

  async create(dto: CreateCourseDto): Promise<CourseDocument> {
    let courseId = dto.id;
    if (courseId === undefined) {
      const lastCourse = await this.courseModel
        .findOne()
        .sort({ id: -1 })
        .select('id')
        .lean()
        .exec();
      courseId = lastCourse ? lastCourse.id + 1 : 1;
    } else {
      const existing = await this.courseModel
        .findOne({ id: courseId })
        .select('_id')
        .lean()
        .exec();
      if (existing) {
        throw new ConflictException(
          `Khóa học với mã id = ${courseId} đã tồn tại`,
        );
      }
    }

    try {
      const created = new this.courseModel({
        id: courseId,
        courseName: dto.courseName.trim(),
        duration: dto.duration,
        tuition: dto.tuition,
        description: dto.description.trim(),
        status: dto.status ?? true,
      });
      return await created.save();
    } catch (error) {
      this.handleWriteError(error, courseId);
    }
  }

  async update(
    idParam: string,
    dto: UpdateCourseDto,
  ): Promise<CourseDocument> {
    const filter = this.buildIdFilter(idParam);
    const current = await this.courseModel.findOne(filter).exec();
    if (!current) {
      throw new NotFoundException(
        `Không tìm thấy khóa học có mã id = ${idParam}`,
      );
    }

    if (dto.id !== undefined && dto.id !== current.id) {
      const duplicate = await this.courseModel
        .findOne({ id: dto.id, _id: { $ne: current._id } })
        .select('_id')
        .lean()
        .exec();
      if (duplicate) {
        throw new ConflictException(
          `Khóa học với mã id = ${dto.id} đã tồn tại`,
        );
      }
    }

    const updateFields: Record<string, unknown> = {};
    if (dto.id !== undefined) updateFields.id = dto.id;
    if (dto.courseName !== undefined) {
      updateFields.courseName = dto.courseName.trim();
    }
    if (dto.duration !== undefined) updateFields.duration = dto.duration;
    if (dto.tuition !== undefined) updateFields.tuition = dto.tuition;
    if (dto.description !== undefined) {
      updateFields.description = dto.description.trim();
    }
    if (dto.status !== undefined) updateFields.status = dto.status;

    if (Object.keys(updateFields).length === 0) {
      return current;
    }

    try {
      const updated = await this.courseModel
        .findByIdAndUpdate(
          current._id,
          { $set: updateFields },
          { returnDocument: 'after', runValidators: true },
        )
        .exec();

      if (!updated) {
        throw new NotFoundException(
          `Không tìm thấy khóa học có mã id = ${idParam}`,
        );
      }
      return updated;
    } catch (error) {
      this.handleWriteError(error, dto.id);
    }
  }

  async remove(
    idParam: string,
  ): Promise<{ message: string; deleted: CourseDocument }> {
    const filter = this.buildIdFilter(idParam);
    const deleted = await this.courseModel.findOneAndDelete(filter).exec();
    if (!deleted) {
      throw new NotFoundException(
        `Không tìm thấy khóa học có mã id = ${idParam}`,
      );
    }
    return {
      message: 'Xóa khóa học thành công',
      deleted,
    };
  }
}

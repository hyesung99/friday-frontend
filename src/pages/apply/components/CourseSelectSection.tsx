import { useFormContext } from "react-hook-form";
import { Card } from "@/components/atoms/Card";
import { COURSES } from "../constants";
import { FieldError } from "./FieldError";
import type { ApplyForm } from "../types";

export const CourseSelectSection = () => {
  const {
    register,
    formState: { errors },
  } = useFormContext<ApplyForm>();

  return (
    <section className="apply-section">
      <h2>1. 강의 선택</h2>
      <Card>
        {COURSES.map((course) => (
          <label key={course.id} className="apply-radio-row">
            <input type="radio" value={course.id} {...register("courseId")} />
            <span>{course.title}</span>
            <span className="apply-course-price">{course.price.toLocaleString()}원</span>
          </label>
        ))}
        <FieldError message={errors.courseId?.message} />
      </Card>
    </section>
  );
};

import { z } from "zod";
import { ValidationError } from "./errors";

export interface ValidationStrategy<TOutput> {
  validate(input: unknown): TOutput;
}

export class ZodValidationStrategy<TSchema extends z.ZodTypeAny>
  implements ValidationStrategy<z.infer<TSchema>>
{
  constructor(
    private readonly schema: TSchema,
    private readonly errorMessage = "Invalid request payload.",
  ) {}

  validate(input: unknown): z.infer<TSchema> {
    const result = this.schema.safeParse(input);
    if (!result.success) {
      const details = result.error.issues.map((issue) => ({
        field: issue.path.join(".") || undefined,
        message: issue.message,
      }));
      throw new ValidationError(this.errorMessage, details);
    }
    return result.data;
  }
}

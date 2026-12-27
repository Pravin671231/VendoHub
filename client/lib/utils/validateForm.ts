import { z } from 'zod';

export type FormErrors<T> = Partial<Record<keyof T, string>>;

/**
 * Validates form values against a Zod schema and returns
 * a typed dictionary of first error messages per field.
 */
export function validateForm<T extends Record<string, unknown>>(
  values: T,
  schema: z.ZodType<T>
): FormErrors<T> {
  const result = schema.safeParse(values);

  if (result.success) {
    return {};
  }

  const errors: FormErrors<T> = {};

  for (const issue of result.error.issues) {
    const field = issue.path[0] as keyof T | undefined;
    if (field && !errors[field]) {
      errors[field] = issue.message;
    }
  }

  return errors;
}

/**
 * Validates a single field against the full Zod schema
 * (supports cross-field rules like confirmPassword or conditional storeName).
 */
export function validateField<T extends Record<string, unknown>>(
  field: keyof T,
  values: T,
  schema: z.ZodType<T>
): string | undefined {
  const errors = validateForm(values, schema);
  return errors[field];
}

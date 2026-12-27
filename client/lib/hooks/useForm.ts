'use client';

import { useState } from 'react';
import { z } from 'zod';
import {
  validateForm,
  validateField,
  type FormErrors,
} from '../utils/validateForm';

interface UseFormProps<T extends Record<string, unknown>> {
  initialValues: T;
  schema: z.ZodType<T>;
  onSubmit?: (values: T) => void | Promise<void>;
}

export function useForm<T extends Record<string, unknown>>({
  initialValues,
  schema,
  onSubmit,
}: UseFormProps<T>) {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<FormErrors<T>>({});
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const target = e.target;
    const name = target.name as keyof T;
    const nextValue =
      target instanceof HTMLInputElement && target.type === 'checkbox'
        ? target.checked
        : target.value;

    setValues((prev) => ({
      ...prev,
      [name]: nextValue,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: undefined,
    }));
  };

  const handleBlur = (
    e: React.FocusEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const name = e.target.name as keyof T;
    if (!name) return;

    const fieldError = validateField(name, values, schema);
    setErrors((prev) => ({
      ...prev,
      [name]: fieldError,
    }));
  };

  const validate = () => {
    const validationErrors = validateForm(values, schema);
    setErrors(validationErrors);
    return Object.keys(validationErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validate()) return false;
    if (!onSubmit) return true;

    try {
      setLoading(true);
      await onSubmit(values);
      return true;
    } catch (error) {
      console.error('Form submission failed:', error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setValues(initialValues);
    setErrors({});
  };

  return {
    values,
    errors,
    loading,
    handleChange,
    handleBlur,
    handleSubmit,
    validate,
    resetForm,
    setValues,
    setErrors,
  };
}

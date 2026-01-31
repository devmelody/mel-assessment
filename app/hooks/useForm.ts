"use client";
import { AxiosError, type AxiosResponse } from "axios";
import React, { useState } from "react";
import { toast } from "sonner";

type FieldHandlerMap<T> = {
  [K in keyof T]?: (value: string) => string;
};

const useForm = <T, R = unknown>(
  initialValues: T,
  apiFunction: (data: T) => Promise<AxiosResponse<R>>,
  fieldHandlers?: FieldHandlerMap<T>,
) => {
  const [formInputs, setFormInputs] = useState<T>(initialValues);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, type } = e.target;
    const { value } = e.currentTarget;
    const keys = name.split(".");

    let handledValue = value;

    if (fieldHandlers && keys[0] in fieldHandlers) {
      handledValue = fieldHandlers[keys[0] as keyof T]!(value);
    }

    // setFormInputs({
    //   ...formInputs,
    //   [name]: handledValue,
    // });
    setFormInputs((prev) => {
      const updated = { ...prev };
      let current: Record<string, unknown> = updated as Record<string, unknown>;

      keys.slice(0, -1).forEach((key) => {
        if (typeof current[key] !== "object" || current[key] === null) {
          current[key] = {};
        }
        current = current[key] as Record<string, unknown>;
      });

      const lastKey = keys[keys.length - 1];
      const prevValue = current[lastKey];

      if (type === "checkbox") {
        const arr = Array.isArray(prevValue) ? [...prevValue] : [];
        const index = arr.indexOf(handledValue);

        if ((e.target as HTMLInputElement).checked) {
          if (index === -1) arr.push(value);
        } else {
          if (index > -1) arr.splice(index, 1);
        }

        current[lastKey] = arr;
      } else {
        current[lastKey] = handledValue;
      }

      return updated;
    });
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>,
    onSuccess?: (res: R) => void,
    onError?: (error: unknown) => void,
  ) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res: AxiosResponse = await apiFunction(formInputs);

      onSuccess?.(res.data);
    } catch (error: unknown) {
      if (error instanceof AxiosError) {
        toast.error(
          (Object.values(error?.response?.data)[0] as string[][0]) ||
            error.response?.data ||
            "Something went wrong, please try again",
        );
        onError?.(error);
        return;
      }
      toast.error("Something went wrong, please try again");

      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };
  return { formInputs, setFormInputs, handleChange, handleSubmit, isLoading };
};

export default useForm;

const getEnvironmentalVariable = (key: string, defaultValue?: string) => {
  const value = process.env[key] ?? defaultValue;

  if (!value) {
    throw new Error(`Missing Environmental Variable: ${key}`);
  }
  return value;
};

export const env = {
  baseUrl: getEnvironmentalVariable("NEXT_PUBLIC_API"),
};

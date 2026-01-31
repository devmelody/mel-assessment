import { AxiosResponse } from "axios";

export const mockPayload = async <T>(data: T): Promise<AxiosResponse<T>> => {
  console.log("Payload:", data);

  return {
    data,
    status: 200,
    statusText: "OK",
    headers: {},
    config: {},
  } as AxiosResponse<T>;
};

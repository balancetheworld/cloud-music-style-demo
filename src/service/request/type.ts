import type { AxiosRequestConfig,AxiosResponse,InternalAxiosRequestConfig } from "axios";

//针对AxiosRequestConfig配置进行扩展，适用于配置单独的拦截器
export interface HYInterceptors{
  requestSuccessFn: (config:InternalAxiosRequestConfig) => InternalAxiosRequestConfig;
  requestFailureFn: (error:unknown) => unknown;
  responseSuccessFn: (res:AxiosResponse) => AxiosResponse;
  responseFailureFn: (error:unknown) => unknown;
}

export interface HYRequestConfig extends  AxiosRequestConfig{
  interceptors?:HYInterceptors;
}
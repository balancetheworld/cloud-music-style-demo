import axios from "axios";
import type {AxiosInstance,AxiosRequestConfig} from "axios";
import type {HYRequestConfig} from "./type";


class HYRequest{

  //js成员声明instance
  instance: AxiosInstance

//封装实例，request实例=>axios实例
  //将全部参数单独写出太过繁琐，直接用config传入
  constructor(config:HYRequestConfig){
    this.instance=axios.create(config)

     //每个instance实例添加拦截器
  this.instance.interceptors.request.use((config)=>{
    console.log("全局请求成功的拦截")
    return config
  },err=>{
    console.log("全局请求失败的拦截")
    return err
  })

this.instance.interceptors.request.use((res)=>{
  console.log("全局响应成功的拦截")
  return res
},err=>{
  console.log("全局响应失败的拦截")
  return err
})

 //针对特定的hyRequest实例添加拦截器
 this.instance.interceptors.request.use(
  config.interceptors?.requestSuccessFn, //可选链
  config.interceptors?.requestFailureFn
 )
 this.instance.interceptors.response.use(
  config.interceptors?.responseSuccessFn,
  config.interceptors?.responseFailureFn
 )

  }

 
  //封装网络请求的方法
  request(config:AxiosRequestConfig){
    this.instance.request(config)
  }

}

export default HYRequest
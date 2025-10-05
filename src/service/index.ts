//统一出口文件
import HYRequest from "./request"
import {BASE_URL,TIME_OUT} from "./config"


//创建实例，可以根据不同url创建多个实例
const hyRequest=new HYRequest({
    baseURL:BASE_URL,
    timeout:TIME_OUT
})

//假设这里还有一个实例，带有自己的拦截器
export const hyRequest2=new HYRequest({
  baseURL:"http://codercba.com:1888/api",
  timeout:8000,

  interceptors:{
    requestSuccessFn:(config)=>{
      console.log("实例2请求成功的拦截")
      return config
    },
    requestFailureFn:(error)=>{
      console.log("实例2请求失败的拦截")
      return error
    },
    responseSuccessFn:(res)=>{
      console.log("实例2响应成功的拦截")
      return res
    },
    responseFailureFn:(err)=>{
      console.log("实例2响应失败的拦截")
      return err
    }

  }
})


export default hyRequest
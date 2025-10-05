import {configureStore} from "@reduxjs/toolkit"
import {useSelector,useDispatch} from 'react-redux'
import type {TypedUseSelectorHook} from 'react-redux'

import counterReducer from "./modules/counter"

const store=configureStore({
  reducer:{
    counter:counterReducer
  }
})


//类型获取
type GetStateFnhType=typeof store.getState
type IRootState=ReturnType<GetStateFnhType>
type DispatchType=typeof store.dispatch

//useAppSelector的一个hook
export const useAppSelector:TypedUseSelectorHook<IRootState>=useSelector
//useAppDispatch的一个hook
export const useAppDispatch :()=>DispatchType=useDispatch

export default store
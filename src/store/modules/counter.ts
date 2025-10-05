import {createSlice} from '@reduxjs/toolkit'

const counterSlice=createSlice({
  name:'counter',
  initialState:{
    count:3,
  },
  reducers:{
    changeCountAction(state,{payload}){
      state.count=payload
    }
  }
})

export const {changeCountAction}=counterSlice.actions //导出方法
export default counterSlice.reducer
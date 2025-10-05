import { Suspense } from "react";
import { Link, useRoutes } from "react-router-dom";
import {shallowEqual} from 'react-redux'
import routes from "./router";
import { useAppSelector,useAppDispatch } from "./store";
import {changeCountAction} from "./store/modules/counter"; //导入方法
// import { IRootState } from "./store";
function App() {

//状态管理解构
const {count}=useAppSelector((state)=>({  //解构出count
  count:state.counter.count
}),shallowEqual)
//事件处理函数
const dispatch=useAppDispatch()
function handleChangeCount(){
  dispatch(changeCountAction(count+1))
}


  return (
    <>
      <div className="App">
        <div className="nav">
          <Link to="/download">Download</Link>
          <Link to="/mine">Mine</Link>
          <Link to="/discover">Discover</Link>
          <Link to="/focus">focus</Link>
        </div>
       <h2>当前计数:{count}</h2>
       <button onClick={handleChangeCount}>修改Count</button>
        <Suspense fallback="loading...">
          <div className="main">{useRoutes(routes)}</div>
        </Suspense>
      </div>
    </>
  );
}

export default App;

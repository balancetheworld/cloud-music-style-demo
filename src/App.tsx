import { Suspense } from "react";
import { Link, useRoutes } from "react-router-dom";
import routes from "./router";

function App() {
  return (
    <>
      <div className="App">
        <div className="nav">
          <Link to="/download">Download</Link>
          <Link to="/mine">Mine</Link>
          <Link to="/discover">Discover</Link>
          <Link to="/focus">focus</Link>
        </div>
        <Suspense fallback="loading...">
          <div className="main">{useRoutes(routes)}</div>
        </Suspense>
      </div>
    </>
  );
}

export default App;

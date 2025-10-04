import { lazy } from "react";
import type { RouteObject } from "react-router-dom";
import { Navigate } from "react-router-dom";

//一级路由懒加载
const Discover = lazy(() => import("@/views/discover"));
const Mine = lazy(() => import("@/views/mine"));
const Focus = lazy(() => import("@/views/focus"));
const Download = lazy(() => import("@/views/download"));

//二级路由懒加载
const Album = lazy(() => import("@/views/discover/c-views/album/index"));
const Artist = lazy(() => import("@/views/discover/c-views/artist/index"));
const Songs = lazy(() => import("@/views/discover/c-views/songs/index"));
const Djradio = lazy(() => import("@/views/discover/c-views/djradio/index"));
const Recommend = lazy(
  () => import("@/views/discover/c-views/recommend/index"),
);
const Ranking = lazy(() => import("@/views/discover/c-views/ranking/index"));
//此时就会打包的不同的json文件，实现懒加载

const router: RouteObject[] = [
  {
    path: "/",
    element: <Navigate to="/discover" />,
  },
  {
    path: "/discover",
    element: <Discover />,
    children: [
      {
        path: "/discover",
        element: <Navigate to="/discover/reconmend" />,
      },
      {
        path: "/discover/reconmend",
        element: <Recommend />,
      },
      {
        path: "/discover/album",
        element: <Album />,
      },
      {
        path: "/discover/artist",
        element: <Artist />,
      },
      {
        path: "/discover/songs",
        element: <Songs />,
      },
      {
        path: "/discover/djradio",
        element: <Djradio />,
      },
      {
        path: "/discover/ranking",
        element: <Ranking />,
      },
    ],
  },
  {
    path: "/mine",
    element: <Mine />,
  },
  {
    path: "/focus",
    element: <Focus />,
  },
  {
    path: "/download",
    element: <Download />,
  },
];

export default router;

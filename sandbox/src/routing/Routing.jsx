import React, { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import MainBody from "../layout/MainBody";
// const Homepage = lazy(() => import("../components/pages/homePages/HomePage"));

const Routing = createBrowserRouter([
  {
    path: "/",
    element: (
      <Suspense fallback={"<Loader />"}>
        <MainBody />
      </Suspense>
    ),
    // errorElement: (
    //   <Suspense fallback={<Loader />}>
    //     <ErrorBoundary />
    //   </Suspense>
    // ), // Handles any errors in route tree
    children: [
      { index: true, element: <Home /> },
      //   { path: "VisitStores", element: <VisitStores /> },
    ],
  },
  {
    path: "*",
    element: "<Page404 />",
  },
]);

export default Routing;

import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router';
import Root from './Pages/Root';
import Page1 from './Pages/Page1';
import Page2 from './Pages/Page2';
import Page3 from './Pages/Page3';
import User from './Pages/User';


function App() {

  const router = createBrowserRouter([
    {
      path: "/", element: <Root />,
      //loader: rootLoader,
      children: [
        { path: "/page1", element: <Page1 />, },
        { path: "/page2", element: <Page2 />, },],
    },
    { path: "/page3/:userId", element: <Page3 /> },
    { path: "/user", element: <User /> }
  ]);

  return (
    <>
      <RouterProvider router={router} />
      {/* <section id="center">

        <h1>Get started</h1>

      </section> */}
    </>
  )
}

export default App

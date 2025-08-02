import './App.css';
import Category from './component/Category';
import AddCategory from './component/AddCategory';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import RootLayout from './component/RootLayout';
import Detail from './component/Detail';
import { Update } from './component/Update';

const router = createBrowserRouter([
  {path : '' , element:<RootLayout/>,children:[
    {
      path: '',
      element: <Category/>
    },
    {
      path: 'category',
      element: <Category/>
    },
    {
      path: 'add-category',
      element: <AddCategory/>
    },
    {
      path: 'detail/:id',
      element: <Detail/>
    },
    {
      path: 'edit/:id',
      element: <Update/>
    }
  ]}
])

function App() {
  return (
    <div>
     
    <RouterProvider router ={router}></RouterProvider>
    </div>
  );
}

export default App;

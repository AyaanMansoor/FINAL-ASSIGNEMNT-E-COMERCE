import AddBlog from './pages/Addblog';
import BlogListing from './pages/BlogListing';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import UpdateBlog from './pages/UpdateBlog';
// import BlogDetails from './pages/BlogDetails';

const routes = [
  { path: '/', Element: Home },
  { path: '/login', Element: Login },
  { path: '/signup', Element: Signup },
  { path: '/blog-listing', Element: BlogListing },
  {path:'/editblog/:id', Element: UpdateBlog },
  { path: '/addblog', Element: AddBlog }
  // { path: '/blog/:id', Element: BlogDetails },
];

export default routes;

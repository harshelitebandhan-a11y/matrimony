import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Spinner from './components/Spinner/Spinner';
import Terms from './pages/Terms/Terms';
import Privacy from './pages/Privacy/Privacy';
import ScrollToTop from "./components/ScrollToTop";

const Home        = lazy(() => import('./pages/Home/Home'));
const About       = lazy(() => import('./pages/About/About'));
const BlogListing = lazy(() => import('./pages/BlogListing/BlogListing'));
const SingleBlog  = lazy(() => import('./pages/SingleBlog/SingleBlog'));
const Contact     = lazy(() => import('./pages/Contact/Contact'));
const CastePage   = lazy(() => import('./pages/CastePage/CastePage'));
const Login       = lazy(() => import('./pages/Login/Login'));
const Register    = lazy(() => import('./pages/Register/Register'));
const Profile     = lazy(() => import('./pages/Profile/Profile'));
const EditProfile = lazy(() => import('./pages/Profile/EditProfile'));
const NotFound    = lazy(() => import('./pages/NotFound/NotFound'));
const ForgotPassword = lazy(() => import('./pages/ForgotPassword/ForgotPassword'));
const ResetPassword  = lazy(() => import('./pages/ResetPassword/ResetPassword'));

export default function App() {
  return (
    <>
      <ScrollToTop />   {/* 👈 Added here */}
      <Header />
     
      <main>
        <Suspense fallback={<Spinner />}>
          <Routes>
            <Route path="/"                element={<Home />}        />
            <Route path="/about"           element={<About />}       />
            <Route path="/blog"            element={<BlogListing />} />
            <Route path="/blog/:slug"      element={<SingleBlog />}  />
            <Route path="/contact"         element={<Contact />}     />
            <Route path="/login"           element={<Login />}       />
            <Route path="/register"        element={<Register />}    />
            <Route path="/profile"         element={<Profile />}     />
            <Route path="/profile/edit"    element={<EditProfile />} />
            <Route path="/matrimony/:slug" element={<CastePage />}   />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password"  element={<ResetPassword />}  />
            <Route path="/terms-and-conditions" element={<Terms />} />
            <Route path="/privacy-policy" element={<Privacy />} />
            <Route path="*"               element={<NotFound />}    />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
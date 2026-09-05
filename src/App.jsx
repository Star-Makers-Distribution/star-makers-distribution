import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider } from '@/lib/AuthContext';
import ScrollToTop from './components/ScrollToTop';
import Home from '@/pages/Home';
import Pricing from '@/pages/Pricing';
import Legal from '@/pages/Legal';
import Stores from '@/pages/Stores';
<<<<<<< HEAD
import BlogAdmin from '@/pages/BlogAdmin';
import Blog from '@/pages/Blog';
import BlogPost from '@/pages/BlogPost';
import CookieConsent from '@/components/starmakers/CookieConsent';
=======
import Login from '@/pages/Login';
import Register from '@/pages/Register';
import ForgotPassword from '@/pages/ForgotPassword';
import ResetPassword from '@/pages/ResetPassword';
>>>>>>> 658d0a3 (Migrate to standalone Amplify app)
// Add page imports here

const AppRoutes = () => {
  return (
<<<<<<< HEAD
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/legal" element={<Legal />} />
        <Route path="/stores" element={<Stores />} />
        <Route path="/blog-admin" element={<BlogAdmin />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
      <CookieConsent />
    </>
=======
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/pricing" element={<Pricing />} />
      <Route path="/legal" element={<Legal />} />
      <Route path="/stores" element={<Stores />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
>>>>>>> 658d0a3 (Migrate to standalone Amplify app)
  );
};


function App() {

  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <ScrollToTop />
          <AppRoutes />
        </Router>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App

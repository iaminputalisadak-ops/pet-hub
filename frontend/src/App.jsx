import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import { CookieConsent, ScrollReset, ScrollToTopButton } from './components/Widgets';
import Home from './pages/Home';
import CategoryPage from './pages/CategoryPage';
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage';
import ContactPage from './pages/ContactPage';
import PetFoodCalculator from './pages/PetFoodCalculator';
import BreedQuiz from './pages/BreedQuiz';
import Statistics from './pages/Statistics';
import StaticPage from './pages/StaticPage';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollReset />
      <Header />
      <main id="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/category/:slug" element={<CategoryPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/pet-food-calculator" element={<PetFoodCalculator />} />
          <Route path="/dog-breed-quiz" element={<BreedQuiz />} />
          <Route path="/uk-pet-statistics" element={<Statistics />} />
          <Route path="/:slug" element={<StaticPage />} />
        </Routes>
      </main>
      <Footer />
      <ScrollToTopButton />
      <CookieConsent />
    </BrowserRouter>
  );
}

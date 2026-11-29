import { Route, Routes, useLocation, useParams } from "react-router";
import Footer from "./components/common/Footer";
import Navbar from "./components/common/Navbar";
import NotFound from "./pages/NotFound";
import HomePage from "./pages/HomePage";
import { useEffect } from "react";
import EventDetailsPage from "./pages/EventDetailsPage";
import { Toaster } from "sonner";
import FavoritesPage from "./pages/FavoritesPage";
import ExplorePage from "./pages/ExplorePage";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);
}

function App() {
  return (
    <div className="flex bg-[#FAF9F5] text-stone-900 flex-col min-h-screen min-w-screen w-full overflow-x-clip selection:bg-orange-100 selection:text-[#E65100]">
      <ScrollToTop />
      <Navbar />
      <div className=" flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/events/:slug" element={<EventDetailsPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
      <Toaster
        richColors
        toastOptions={{
          style: {
            borderRadius: "1rem",
            border: "1px solid #EBE8dF",
            fontFamily: `"Plus Jakarata Sans",sans-serif`,
            fontSize: "13px",
          },
        }}
      />
    </div>
  );
}

export default App;

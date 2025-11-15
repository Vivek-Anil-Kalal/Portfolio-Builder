// Node modules
import { ReactLenis } from "lenis/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// Register GSAP plugins
gsap.registerPlugin(useGSAP, ScrollTrigger);

// Components
import "./App.css";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Review from "./components/Review";
import Skill from "./components/Skill";
import Work from "./components/Work";
import {
  BrowserRouter,
  Route,
  Routes,
  useNavigate,
  useParams,
} from "react-router-dom";
import UserInfo from "./components/UserInfo";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import {
  setError,
  setLoading,
  setPortfolio,
} from "./state/slices/portfolioSlice";
import { MY_PORTFOLIO } from "./data/myportfolio";
import { getPortfolioBySlug } from "./api/portfolio";

function LandingPage() {
  // States and Redux
  const { slug } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const portfolio = useSelector((s) => s.portfolio.portfolio);
  const loading = useSelector((s) => s.portfolio.loading);
  const error = useSelector((s) => s.portfolio.error);

  const [fetching, setFetching] = useState(false);
  // ---------------------------------------------------------------
  // 2. If slug exists → fetch public portfolio
  // ---------------------------------------------------------------
  useEffect(() => {
    if (!slug) return; // no slug → show your own

    // Already have the right one → skip network call
    if (portfolio?.slug === slug) return;

    const fetchPublic = async () => {
      setFetching(true);
      dispatch(setLoading());

      try {
        const portfolio = await getPortfolioBySlug(slug);

        dispatch(setPortfolio(portfolio));
      } catch (err) {
        dispatch(
          setError(err.response?.data?.message || "Portfolio not found")
        );
        navigate("/", { replace: true });
      } finally {
        setFetching(false);
      }
    };

    fetchPublic();
  }, [slug, portfolio?.slug, dispatch, navigate]);

  useGSAP(() => {
    const elements = gsap.utils.toArray(".reveal-up");

    elements.forEach((el) => {
      gsap.to(el, {
        scrollTrigger: {
          trigger: el,
          start: "-200 bottom",
          end: "bottom 80%",
          scrub: true,
        },
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.out",
      });
    });
  });

  useEffect(() => {

  }, [portfolio]);  
  // ---------------------------------------------------------------
  // UI States
  // ---------------------------------------------------------------
  if (loading || fetching) {
    return <p className="text-center py-20">Loading portfolio...</p>;
  }

  return (
    <ReactLenis root>
      <Header />
      <main>
        <Hero />
        <About />
        <Skill />
        <Work />
        <Review />
        <Contact />
      </main>
      <Footer />
    </ReactLenis>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/user-info" element={<UserInfo />} />
        {/* The slug route is handled by LandingPage via useParams */}
        <Route path="/:slug" element={<LandingPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

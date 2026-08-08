import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <>
      <Helmet>
        <title>404 — Page Not Found | Ananiya Ermias</title>
        <meta
          name="description"
          content="This page doesn't exist. Head back to the Ananiya Ermias portfolio to explore 3D websites, cinematic ads and brand design work."
        />
        <meta name="robots" content="noindex, follow" />
        <meta property="og:title" content="404 — Page Not Found | Ananiya Ermias" />
        <meta
          property="og:description"
          content="This page doesn't exist. Return to the Ananiya Ermias portfolio home page."
        />
        <meta property="og:url" content={`https://ananiya-portfolio.lovable.app${location.pathname}`} />
      </Helmet>
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="mb-4 text-4xl font-bold text-foreground">404</h1>
          <p className="mb-4 text-xl text-muted-foreground">Oops! Page not found</p>
          <a href="/" className="text-primary underline hover:opacity-80">
            Return to Home
          </a>
        </div>
      </div>
    </>
  );
};

export default NotFound;

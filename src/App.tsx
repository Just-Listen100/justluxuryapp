import {RouterProvider, useRouter} from './components/RouterContext';
import {SiteFooter} from './components/SiteFooter';
import {SiteHeader} from './components/SiteHeader';
import {ContactPage} from './pages/ContactPage';
import {HomePage} from './pages/HomePage';
import {
  AboutPage,
  ConsultationPage,
  FaqPage,
  FleetPage,
  OfficesPage,
  PricingPage,
  SystemsPage,
} from './pages/SubPages';

function AppRoutes() {
  const {pathname} = useRouter();

  switch (pathname) {
    case '/systems':
      return <SystemsPage />;
    case '/fleet':
      return <FleetPage />;
    case '/offices':
      return <OfficesPage />;
    case '/pricing':
      return <PricingPage />;
    case '/about':
      return <AboutPage />;
    case '/faq':
      return <FaqPage />;
    case '/consultation':
      return <ConsultationPage />;
    case '/contact':
      return <ContactPage />;
    default:
      return <HomePage />;
  }
}

export default function App() {
  return (
    <RouterProvider>
      <div className="flex min-h-svh flex-col bg-background text-foreground">
        <SiteHeader />
        <div className="flex-1">
          <AppRoutes />
        </div>
        <SiteFooter />
      </div>
    </RouterProvider>
  );
}

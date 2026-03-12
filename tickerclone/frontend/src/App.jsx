// frontend/src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// Layouts
import PageWrapper from './components/layout/PageWrapper.jsx';

// Pages
import Dashboard from './pages/Dashboard.jsx';
import StockDetail from './pages/StockDetail.jsx';
import StockScreener from './pages/StockScreener.jsx';
import Portfolio from './pages/Portfolio.jsx';
import Watchlist from './pages/Watchlist.jsx';
import MutualFundDetail from './pages/MutualFundDetail.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';

// Initialize React Query client with basic config
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: false,
      staleTime: 5 * 60 * 1000, // 5 minutes cache
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          {/* Auth Routes (No PageWrapper) */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Main App Routes (Wrapped in Navbar/Sidebar layout) */}
          <Route path="/" element={<PageWrapper><Dashboard /></PageWrapper>} />
          
          <Route path="/stocks/:symbol" element={<PageWrapper><StockDetail /></PageWrapper>} />
          <Route path="/screener" element={<PageWrapper><StockScreener /></PageWrapper>} />
          
          <Route path="/portfolio" element={<PageWrapper><Portfolio /></PageWrapper>} />
          <Route path="/watchlist" element={<PageWrapper><Watchlist /></PageWrapper>} />
          
          <Route path="/mf/:id" element={<PageWrapper><MutualFundDetail /></PageWrapper>} />

          {/* Catch-all redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;

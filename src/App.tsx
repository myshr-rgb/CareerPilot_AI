// ============================================================
// CareerPilot AI — App Root
// ============================================================
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { AppProvider } from './context/AppContext';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { ToastContainer } from './components/ui/Toast';
import { AppRoutes } from './routes/AppRoutes';

export function App() {
  return (
    <ErrorBoundary>
      <ToastProvider>
        <AppProvider>
          <ThemeProvider>
            <ToastContainer />
            <BrowserRouter>
              <AppRoutes />
            </BrowserRouter>
          </ThemeProvider>
        </AppProvider>
      </ToastProvider>
    </ErrorBoundary>
  );
}

export default App;

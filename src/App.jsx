import { BrowserRouter } from 'react-router';
import { ThemeProvider } from './app/providers/ThemeProvider';
import { UserProvider } from './app/providers/UserProvider';
import AppRoutes from './app/routes/AppRoutes';

export default function App() {
  return (
    <ThemeProvider>
      <UserProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </UserProvider>
    </ThemeProvider>
  );
}

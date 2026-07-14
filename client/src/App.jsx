import { BrowserRouter } from 'react-router-dom';
import { AppRoutes } from './routes';

/**
 * App.jsx — Root component and router container.
 * Loads the centralized AppRoutes module which wraps pages in layout components.
 */
function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;

import { Provider } from "react-redux";

import { store } from "./redux/store";
import { AuthProvider } from "./components/layout/AuthProvider";
import { ToastProvider } from "./components/common/ToastProvider";
import { ThemeProvider } from "./context/ContextTheme";
import AppRoutes from "./router/apppRouter";

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <AuthProvider>
          <ToastProvider />
          <AppRoutes />
        </AuthProvider>
      </ThemeProvider>
    </Provider>
  );
}

export default App;

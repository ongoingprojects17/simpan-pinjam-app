import { Provider } from "react-redux";

import { store, persistor } from "./redux/store";
import { AuthProvider } from "./components/layout/AuthProvider";
import { ToastProvider } from "./components/common/ToastProvider";
import { ThemeProvider } from "./context/ContextTheme";
import AppRoutes from "./router/apppRouter";
import { AppShell } from "./components/layout/Appshell";
import { PersistGate } from "redux-persist/integration/react";

function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <ThemeProvider>
          <AuthProvider>
            <AppShell>
              <ToastProvider />
              <AppRoutes />
            </AppShell>
          </AuthProvider>
        </ThemeProvider>
      </PersistGate>
    </Provider>
  );
}

export default App;

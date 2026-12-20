import { RouterProvider } from "react-router";
import { router } from "../src/routes";
import { PreferencesProvider } from "../src/contexts/PreferencesContext";

export default function App() {
  return (
    <PreferencesProvider>
      <RouterProvider router={router} />
    </PreferencesProvider>
  );
}

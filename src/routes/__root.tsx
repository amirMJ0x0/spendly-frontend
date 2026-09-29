import { createRootRoute, Outlet } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import {
  DirectionProvider,
  MantineProvider,
  createTheme,
  DEFAULT_THEME,
} from "@mantine/core";
import { Notifications } from "@mantine/notifications";
import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";
import "@fontsource-variable/vazirmatn";

const theme = createTheme({
  fontFamily: "Vazirmatn Variable, sans-serif",
  headings: {
    fontFamily: `Vazirmatn Variable, ${DEFAULT_THEME.fontFamily}`,
  },
});

export const Route = createRootRoute({
  component: () => (
    <DirectionProvider initialDirection="rtl">
      <MantineProvider theme={theme} defaultColorScheme="dark">
        <Notifications position="top-right" />
        <main
          style={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Outlet />
        </main>
        <TanStackRouterDevtools />
      </MantineProvider>
    </DirectionProvider>
  ),
});

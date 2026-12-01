import { createRootRoute, createRootRouteWithContext, Outlet } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import type { QueryClient } from "@tanstack/react-query";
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

export interface RouterContext {
  queryClient: QueryClient;
}

const theme = createTheme({
  fontFamily: "Vazirmatn Variable, sans-serif",
  headings: {
    fontFamily: `Vazirmatn Variable, ${DEFAULT_THEME.fontFamily}`,
  },
});

export const Route = createRootRouteWithContext<RouterContext>()({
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

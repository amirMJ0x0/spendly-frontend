import { lazy, Suspense } from "react";
import { createRootRouteWithContext, Outlet } from "@tanstack/react-router";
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

const TanStackRouterDevtools = import.meta.env.DEV
  ? lazy(() =>
      import("@tanstack/react-router-devtools").then((res) => ({
        default: res.TanStackRouterDevtools,
      })),
    )
  : null;

export const Route = createRootRouteWithContext<RouterContext>()({
  component: () => (
    <DirectionProvider initialDirection="rtl">
      <MantineProvider theme={theme} defaultColorScheme="light">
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
        {TanStackRouterDevtools && (
          <Suspense fallback={null}>
            <TanStackRouterDevtools />
          </Suspense>
        )}
      </MantineProvider>
    </DirectionProvider>
  ),
});

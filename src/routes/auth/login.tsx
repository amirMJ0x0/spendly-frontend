import { createFileRoute } from "@tanstack/react-router";
import { Container, Center } from "@mantine/core";
import { AuthForm } from "@/features/auth";

export const Route = createFileRoute("/auth/login")({
  component: LoginPage,
});

function LoginPage() {
  return (
    <Container
      size="xs"
      px={{ base: "md", sm: "lg" }}
      py="xl"
      style={{ flex: 1, display: "flex", alignItems: "center" }}
    >
      <Center style={{ width: "100%" }}>
        <AuthForm />
      </Center>
    </Container>
  );
}

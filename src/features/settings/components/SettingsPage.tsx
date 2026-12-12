import { Alert, Button, SimpleGrid, Skeleton, Stack, Text } from "@mantine/core";
import { PageHeader } from "@/components/ui/PageHeader";
import { extractErrorMessage } from "@/lib/errors";
import { useUser } from "@/features/auth";
import { ProfileDetailsCard } from "./ProfileDetailsCard";
import { ProfileImageCard } from "./ProfileImageCard";

export function SettingsPage() {
  const { data: user, isPending, isError, error, refetch } = useUser();

  return (
    <div>
      <PageHeader
        title="تنظیمات"
        description="پروفایل و اطلاعات حساب خود را مدیریت کنید."
      />

      {isPending && (
        <SimpleGrid cols={{ base: 1, md: 3 }} spacing="md">
          <Skeleton height={320} radius="xl" />
          <Skeleton height={320} radius="xl" className="md:col-span-2" />
        </SimpleGrid>
      )}

      {isError && (
        <Alert color="red" title="خطا در دریافت اطلاعات کاربر" radius="lg">
          <Stack gap="sm" align="flex-start">
            <Text size="sm">{extractErrorMessage(error)}</Text>
            <Button size="xs" variant="light" onClick={() => refetch()}>
              تلاش دوباره
            </Button>
          </Stack>
        </Alert>
      )}

      {user && (
        <SimpleGrid cols={{ base: 1, md: 3 }} spacing="md">
          <ProfileImageCard user={user} />
          <div className="md:col-span-2">
            <ProfileDetailsCard user={user} />
          </div>
        </SimpleGrid>
      )}
    </div>
  );
}

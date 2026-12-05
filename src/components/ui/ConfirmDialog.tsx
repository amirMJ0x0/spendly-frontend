import { useState } from "react";
import { Button, Group, Modal, Text } from "@mantine/core";
import { extractErrorMessage } from "@/lib/errors";

interface ConfirmDialogProps {
  opened: boolean;
  onClose: () => void;
  onConfirm: () => Promise<unknown> | unknown;
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  confirmColor?: string;
}

export function ConfirmDialog({
  opened,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = "تایید",
  cancelLabel = "انصراف",
  confirmColor = "red",
}: ConfirmDialogProps) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Clear the dialog state on every close so it opens fresh next time.
  const handleClose = () => {
    setPending(false);
    setError(null);
    onClose();
  };

  const handleConfirm = async () => {
    setPending(true);
    setError(null);

    try {
      await onConfirm();
      handleClose();
    } catch (err) {
      setError(extractErrorMessage(err));
      setPending(false);
    }
  };

  return (
    <Modal
      opened={opened}
      onClose={handleClose}
      title={title}
      centered
      radius="lg"
      size="md"
    >
      {description && (
        <Text size="sm" c="dimmed">
          {description}
        </Text>
      )}

      {error && (
        <Text size="sm" c="red" mt="sm">
          {error}
        </Text>
      )}

      <Group justify="flex-end" mt="lg" gap="sm">
        <Button variant="default" onClick={handleClose} disabled={pending}>
          {cancelLabel}
        </Button>
        <Button color={confirmColor} loading={pending} onClick={handleConfirm}>
          {confirmLabel}
        </Button>
      </Group>
    </Modal>
  );
}

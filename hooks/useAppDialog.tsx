import AppConfirmationDialog, {
  AppConfirmationDialogProps,
} from "@/components/layout/AppConfirmationDialog";
import { useState } from "react";

export const useAppDialog = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const [dialogConfig, setDialogConfig] = useState<AppConfirmationDialogProps>({
    description: "",
    title: "",
  });

  const showDialog = (config: AppConfirmationDialogProps) => {
    setIsOpen(true);
    setDialogConfig({
      ...config,
      onConfirm: async () => {
        setIsLoading(true);
        await config.onConfirm?.();
        setIsOpen(false);
        setIsLoading(false);
      },
    });
  };

  const DialogWrapper = (
    <AppConfirmationDialog
      isOpen={isOpen}
      isLoading={isLoading}
      setIsOpen={setIsOpen}
      {...dialogConfig}
    />
  );

  return { showDialog, DialogWrapper };
};

import React, { Dispatch, SetStateAction, useState } from "react";
import { OverlayWrapper } from "../tailgrids/core/overlay";
import { Button } from "../tailgrids/core/button";
import { AlertDialog } from "../tailgrids/core/alert-dialog";
import {
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../tailgrids/core/dialog";

export interface AppConfirmationDialogProps {
  isLoading?: boolean;
  onConfirm?: () => void;
  onCancel?: () => void;
  title: string;
  description: string;
  isOpen?: boolean;
  setIsOpen?: Dispatch<SetStateAction<boolean>>;
}
const AppConfirmationDialog = ({
  isLoading,
  onConfirm,
  title,
  description,
  isOpen = false,
  onCancel,
  setIsOpen,
}: AppConfirmationDialogProps) => {
  const onConfirmHandler = async () => {
    await onConfirm?.();
  };

  const onCancelHandler = async () => {
    await onCancel?.();
    setIsOpen?.(false);
  };
  return (
    <OverlayWrapper>
      <AlertDialog isOpen={isOpen} isKeyboardDismissDisabled={isLoading}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose
            disabled={isLoading}
            onClick={onCancelHandler}
            appearance="outline"
          >
            Cancel
          </DialogClose>
          <Button
            disabled={isLoading}
            pending={isLoading}
            onPress={onConfirmHandler}
          >
            Continue
          </Button>
        </DialogFooter>
      </AlertDialog>
    </OverlayWrapper>
  );
};

export default AppConfirmationDialog;

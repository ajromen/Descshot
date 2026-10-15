import {ReactNode} from "react";
import {ComplexLabel} from "@/settings/components/ComplexLabel.tsx";
import {Button} from "@/components/animate-ui/components/buttons/button.tsx";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog.tsx";

interface ComplexActionProps {
    label: string;
    description?: string;
    buttonLabel: string;
    dialogTitle: string;
    dialogDescription: string;
    onConfirm: () => void | Promise<void>;
    confirmLabel?: string;
    cancelLabel?: string;
    children?: ReactNode;
}

export function ComplexAction({
                                  label,
                                  description,
                                  buttonLabel,
                                  dialogTitle,
                                  dialogDescription,
                                  onConfirm,
                                  confirmLabel = buttonLabel,
                                  cancelLabel = "Cancel",
                              }: ComplexActionProps) {
    return (
        <div className="flex items-center justify-between gap-4">
            <ComplexLabel
                label={label}
                description={description}
            />

            <AlertDialog>
                <AlertDialogTrigger render={<Button variant="outline"/>}>
                    {buttonLabel}
                </AlertDialogTrigger>

                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>
                            {dialogTitle}
                        </AlertDialogTitle>

                        <AlertDialogDescription>
                            {dialogDescription}
                        </AlertDialogDescription>
                    </AlertDialogHeader>

                    <AlertDialogFooter>
                        <AlertDialogCancel>
                            {cancelLabel}
                        </AlertDialogCancel>

                        <AlertDialogAction onClick={onConfirm}>
                            {confirmLabel}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}

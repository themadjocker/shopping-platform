import { useToast } from "@/lib/hooks/use-toast"
import {Toast,ToastClose,ToastDescription,ToastProvider,ToastTitle,ToastViewport,} from "@/components/ui/toast"
import { CheckCircle, XCircle, AlertTriangle, Info } from "lucide-react";

const variantIcons = {
  default: <Info className="h-5 w-5 text-blue-500" />,
  destructive: <XCircle className="h-5 w-5 text-red-500" />,
  success: <CheckCircle className="h-5 w-5 text-green-500" />,
  warning: <AlertTriangle className="h-5 w-5 text-yellow-500" />,
};

export function Toaster() {
  const { toasts } = useToast()

  return (
    <ToastProvider>
      {toasts.map(({ id, title, description, action, variant, ...props }) => {
        // Fallback to 'default' if no variant is provided.
        const Icon = variantIcons[variant || "default"];

        return (
          <Toast key={id} {...props} variant={variant}>
            <div className="flex items-start gap-3">
              {Icon}
              <div className="grid gap-1">
                {title && <ToastTitle>{title}</ToastTitle>}
                {description && (
                  <ToastDescription>{description}</ToastDescription>
                )}
              </div>
            </div>
            {action}
            <ToastClose />
          </Toast>
        );
      })}
      <ToastViewport />
    </ToastProvider>
  );
}

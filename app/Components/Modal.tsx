import { X } from "lucide-react";
import { useEffect } from "react";
import { createPortal } from "react-dom";

const Modal = ({
  isOpen,
  setIsOpen,
  modalContent,
  containerMaxWidth = "",
  showCancel = false,
  closeOnClick = true,
}: {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  modalContent: React.ReactNode;
  containerMaxWidth?: string;
  showCancel?: boolean;
  closeOnClick?: boolean;
}) => {
  useEffect(() => {
    const originalStyle = getComputedStyle(document.body).overflow;
    if (isOpen) {
      document.body.style.overflow = "hidden";

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          setIsOpen(false);
        }
      };

      document.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = originalStyle;
        document.removeEventListener("keydown", handleKeyDown);
      };
    }

    return () => {
      document.body.style.overflow = originalStyle;
    };
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  return createPortal(
    <div
      className="fixed h-screen inset-0 bg-black/40 backdrop-blur-xs isolate z-999 flex items-center justify-center overflow-auto"
      onClick={() => {
        if (closeOnClick) {
          setIsOpen(false);
        }
      }}
      inert
    >
      <div
        className={`relative w-full mx-4 ${containerMaxWidth}`}
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        {showCancel && (
          <div
            className="absolute top-4 right-4 cursor-pointer"
            onClick={() => {
              setIsOpen(false);
            }}
          >
            <X size={20} />
          </div>
        )}
        <div className="w-full overflow-auto">{modalContent}</div>
      </div>
    </div>,
    document.body,
  );
};

export default Modal;

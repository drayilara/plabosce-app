"use client";

import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import Button from "@/components/shared/Button";

export default function Example({ open, onRequestAccess }) {
  return (
    <Dialog open={open} onClose={() => {}} className="relative z-10">
      {/* Background overlay */}
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-gray-500/75 transition-opacity 
                   data-[closed]:opacity-0 data-[enter]:duration-300 
                   data-[leave]:duration-200 data-[enter]:ease-out 
                   data-[leave]:ease-in"
      />

      {/* Centered panel container */}
      <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
        {/* Changed items-end -> items-center */}
        <div className="flex min-h-full items-center justify-center p-4 text-center sm:items-center sm:p-0">
          <DialogPanel
            transition
            className="relative transform overflow-hidden rounded-[24px] bg-white px-6 py-5 text-left 
                       shadow-xl transition-all data-[closed]:translate-y-4 data-[closed]:opacity-0 
                       data-[enter]:duration-300 data-[leave]:duration-200 data-[enter]:ease-out 
                       data-[leave]:ease-in sm:my-8 sm:w-full sm:max-w-md data-[closed]:sm:translate-y-0 
                       data-[closed]:sm:scale-95"
          >
            {/* Title and description */}
            <div>
              <DialogTitle
                as="h3"
                className="text-xl font-semibold text-gray-900 mb-[16px]"
              >
                Enable your microphone
              </DialogTitle>
              <div className="mt-2 mb-[42px]">
                <p className="text-sm text-gray-600">
                  We need your microphone to continue. Please click the “Enable”
                  button below and then click “Allow” in the browser popup.
                </p>
              </div>
            </div>

            {/* Action buttons */}
            <div className="mt-5 sm:flex sm:flex-row-reverse">
              <Button
                type="button"
                colorScheme="yellow"
                onClick={onRequestAccess}
              >
                Enable
              </Button>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
}

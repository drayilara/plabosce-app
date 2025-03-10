"use client";

import { Fragment, useState } from "react";
import { Dialog, Transition } from "@headlessui/react";
import Microphone from "@/components/icons/Microphone"

export default function MicrophoneDeniedModal({open}) {

  return (
    <Transition.Root show={open} as={Fragment}>
      <Dialog as="div" className="relative z-10" onClose={() => { }}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-gray-500/75" aria-hidden="true" />
        </Transition.Child>

        {/* Panel positioning */}
        <div className="fixed inset-0 z-10 flex items-center justify-center p-4">
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
            enterTo="opacity-100 translate-y-0 sm:scale-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100 translate-y-0 sm:scale-100"
            leaveTo="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
          >
            <Dialog.Panel
              className="mx-auto flex w-full max-w-md items-center space-x-4 
                         rounded-[24px] bg-white p-4 shadow-lg transition-all"
            >
              {/* Circular icon container */}
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gray-100">
                <Microphone/>
              </div>

              {/* Title + subtitle */}
              <div>
                <Dialog.Title className="text-lg font-bold text-black mb-[6px]">
                  Microphone access denied
                </Dialog.Title>
                <p className="text-sm text-gray-600">
                  Please enable microphone access in your browser’s settings.
                </p>
              </div>
            </Dialog.Panel>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition.Root>
  );
}

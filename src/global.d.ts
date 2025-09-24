export {};

declare global {
    interface Window {
        __WB_MANIFEST: any;
    }

    interface Navigator {
        serviceWorker: ServiceWorkerContainer;
    }
}
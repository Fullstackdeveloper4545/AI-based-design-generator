// typeform.d.ts
declare global {
    interface TypeformEmbed {
        makeWidget: (element: HTMLElement, url: string, options?: object) => void;
        makePopup: (url: string, options?: object) => { open: () => void };
    }

    interface Window {
        typeformEmbed: TypeformEmbed;
    }
}

export {};
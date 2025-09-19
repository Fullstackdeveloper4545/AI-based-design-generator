interface TypeformOptions {
    hideFooter?: boolean;
    hideHeaders?: boolean;
    onReady?: () => void;
    onClose?: () => void;
}

interface TypeformEmbed {
    makeWidget: (element: HTMLElement, url: string, options?: TypeformOptions) => void;
    makePopup: (url: string, options?: TypeformOptions) => { 
        open: () => void; 
    };
}

// Расширяем глобальный объект Window
declare global {
    interface Window {
        typeformEmbed: TypeformEmbed;
    }
}

// Убедитесь, что вы объявили typeformEmbed таким образом
declare const typeformEmbed: TypeformEmbed;

// Теперь ваш код может выглядеть так
if (typeformEmbed && typeof typeformEmbed.makeWidget === 'function') {
    typeformEmbed.makeWidget(embedContainer, selectedUrl);
}

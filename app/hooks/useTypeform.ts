// src/hooks/useTypeform.ts

import { useState } from "react";

const useTypeform = (typeformUrls: string[]) => {
  // const [isScriptLoaded, setIsScriptLoaded] = useState(false);
  const [activeFormIndex, setActiveFormIndex] = useState<number | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [showCloseButton, setShowCloseButton] = useState(false);
  const [formUrl, setFormUrl] = useState<string>("");

  // Load the Typeform embed script
  const loadTypeformScript = (): Promise<boolean> => {
    return new Promise((resolve) => {
      if (window.typeformEmbed) {
        resolve(true);
      } else {
        const script = document.createElement("script");
        script.src = "https://embed.typeform.com/embed.js";
        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);
        document.body.appendChild(script);
      }
    });
  };

  // Open a specific form by index
  const openForm = async (index: number) => {
    setShowCloseButton(false);
    setTimeout(() => setShowCloseButton(true), 2000); // Show close button after 2s

    if (activeFormIndex !== null && activeFormIndex !== index) {
      closeForm(); // Close the currently open form if switching
    }

    setFormUrl(typeformUrls[index]);
    setActiveFormIndex(index);
    setModalVisible(true);

    // Load the Typeform script if not already loaded
    const result = await loadTypeformScript();
    if (result) {
      const typeformEmbed = window.typeformEmbed;
      const embedContainer = document.getElementById(`typeform-embed`);

      if (embedContainer && typeformEmbed) {
        typeformEmbed.makeWidget(embedContainer, typeformUrls[index], {
          hideFooter: true,
          hideHeaders: true,
          onReady: () => console.log("Typeform is ready!"),
          onClose: () => closeForm(), // Close when Typeform closes
        });
      }
    }

    // Adding class for modal overlay
    const modalOverlay = document.querySelector(".modal-overlay");
    if (modalOverlay) {
      modalOverlay.classList.add("active");
    }
  };

  // Close the current Typeform
  const closeForm = () => {
    const modalOverlay = document.querySelector(".modal-overlay");
    if (modalOverlay) {
      modalOverlay.classList.remove("active");
    }

    setTimeout(() => {
      const embedContainer = document.getElementById("typeform-embed");
      if (embedContainer) {
        embedContainer.innerHTML = ""; // Clear the form
      }
      setFormUrl("");
      setModalVisible(false);
      setActiveFormIndex(null);
      setShowCloseButton(false);
    }, 300); // Delay before clearing
  };

  // Open a random form from the list
  const openRandomForm = async () => {
    const randomIndex = Math.floor(Math.random() * typeformUrls.length);
    await openForm(randomIndex);
  };

  return {
    activeFormIndex,
    modalVisible,
    showCloseButton,
    formUrl,
    openForm,
    openRandomForm,
    closeForm,
  };
};

export default useTypeform;

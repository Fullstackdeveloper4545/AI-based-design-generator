// hooks/useDemoForm.ts
import { useState } from "react";


export function useDemoForm() {
  const [isDemoFormOpen, setIsDemoFormOpen] = useState(false);

  const openDemoForm = () => {
    setIsDemoFormOpen(true);
  };

const closeDemoForm = () => {
  setIsDemoFormOpen(false);
};


  return {
    isDemoFormOpen,
    openDemoForm,
    closeDemoForm,
  };
}

export default useDemoForm;

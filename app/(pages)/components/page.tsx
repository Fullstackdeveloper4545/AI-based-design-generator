"use client";

import React from 'react';
import ComponentLibrary from '../../components/ui/ComponentLibrary';

export default function ComponentsPage() {
  const handleComponentSelect = (component: any) => {
    console.log('Selected component:', component);
    // Here you can implement logic to add the component to a project
    // or show more details about the component
  };

  return (
    <div className="h-screen">
      <ComponentLibrary 
        onComponentSelect={handleComponentSelect}
        showPreview={true}
      />
    </div>
  );
}

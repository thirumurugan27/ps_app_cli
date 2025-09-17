import React from 'react';

// Navigation reference for navigation outside of React components
export const navigationRef = React.createRef();

// Helper function to navigate programmatically
export function navigate(name, params) {
  navigationRef.current?.navigate(name, params);
}

// Helper function to replace current screen
export function replace(name, params) {
  navigationRef.current?.replace(name, params);
}

// Helper function to go back
export function goBack() {
  navigationRef.current?.goBack();
}

// Helper function to reset navigation stack
export function reset(state) {
  navigationRef.current?.reset(state);
}

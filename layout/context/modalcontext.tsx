// import React, { useState, createContext, useRef } from 'react';
// import { ChildContainerProps, MenuContextProps } from '@/types';
// import { Toast } from 'primereact/toast';
// import { ToastContextProps } from '@/types/layout';
// import { Dialog } from 'primereact/dialog';
// import { Sidebar } from 'primereact/sidebar';

// export const ToastContext = createContext({} as ToastContextProps);

// export const ToastProvider = ({ children }: ChildContainerProps,{dialogChildren}: ChildContainerProps) => {
//     const toastRef = useRef<Dialog | Sidebar>(null)
//     const value = {
//         ref: toastRef.current,
//     };

//     return (
//     <ToastContext.Provider value={value}>
//         <Dialog position="bottom-center" ref={toastRef}>{dialogChildren}</Dialog> 
//         {children}
//     </ToastContext.Provider>
//     );
// };

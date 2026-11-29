import React, { useState, createContext, useRef } from 'react';
import { ChildContainerProps, MenuContextProps } from '@/types';
import { Toast } from 'primereact/toast';
import { ToastContextProps } from '@/types/layout';

export const ToastContext = createContext({} as ToastContextProps);

export const ToastProvider = ({ children }: ChildContainerProps) => {
    const toastRef = useRef<Toast>(null)

    const value = {
        ref : toastRef.current,
       show : toastRef.current?.show,
    };

    return <ToastContext.Provider value={value}><Toast position="bottom-center" ref={toastRef}/>{children}</ToastContext.Provider>;
};

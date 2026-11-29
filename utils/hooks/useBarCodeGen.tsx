import { useEffect, useState } from "react";
import bwipjs from 'bwip-js';
import style from "styled-jsx/style";

// CUSTOM HOOK - QR CODE CREATOR
const useBarCodeGen = (type: string, data: string, isLoading: boolean) => {
    const [qr, setQr] = useState<string|null>(null);
    useEffect(() => {
        isLoading=true
        let canvas = document.createElement("canvas");
        try {
            bwipjs.toCanvas(canvas, {
                bcid: type,       // Barcode type
                text: data ?? "no data",    // Text to encode
                scale: 2,
            });
            setQr(canvas.toDataURL("image/png"));
            isLoading=false;
        } catch (e) {
            console.error("createQrCode error:", e);
        }
    }, [type, data]);
    return qr;
};
export default useBarCodeGen
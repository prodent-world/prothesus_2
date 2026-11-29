// app/PostHogPageView.tsx
'use client'

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { usePostHog } from 'posthog-js/react';
import useLocalStorage from "@/utils/hooks/useLocalStorage";
import { createClient } from "@/utils/supabase/client";
import { BlockUI } from "primereact/blockui";
import { Stack } from "@mui/material";
import { ProgressSpinner } from "primereact/progressspinner";
import { blobToBase64 } from "@/utils/blobTob64";
import useNetwork from "@/utils/hooks/useNetwork";
import { Toast } from "primereact/toast";
import useOnlineStatus from "@/utils/hooks/useAppIsOnline";

export default function LoadingConfig({ children }: any) {
  const isOnline = useOnlineStatus()
  const toast_ref = useRef<Toast>(null)
  const [odontoImagesLS, setOdontoImagesLS] = useLocalStorage('odonto_images', {})
  const [odontoImages, setOdontoImages] = useState({})

  const [loadingImages, setLoadingImages] = useState(false)
  const supabase = createClient();
  // useEffect(() => {
  //   console.log("useEffect")
  //   isOnline ? toast_ref.current?.show({ severity: 'info', summary: 'Vous ëtes en ligne', detail: 'Vous ëtes en ligne :' }) : toast_ref.current?.show({ severity: 'info', summary: 'Vous ëtes en ligne', detail: 'Pas de internet :' })
  // }, [])
  useEffect(() => {
    const loadimages = async () => {
      let obj = {}
      const { data, error } = await supabase
        .storage
        .from('tooths')
        //TODO filter already existing images in case of error
        .list('', { limit: 600, sortBy: { column: 'name', order: 'asc' }, })
      console.log("Loading Images", data)
      data?.forEach(async (obj_) => {
        const { data: img_blob, error } = await supabase
          .storage
          .from('tooths')
          .download(obj_.name);
        const tooth_b64 = await blobToBase64(img_blob!);
        console.log({ [obj_.name]: tooth_b64 })
        // obj = { ...obj, [obj_.name]: tooth_b64 }
        setOdontoImagesLS((prev) => ({ ...prev, [obj_.name]: tooth_b64 }))
      })

    }
    console.log(Object.hasOwn(odontoImages, "last_updated"))
    //TODO CHECK LS for updates from backend
    if (!(Object.keys(odontoImagesLS).length >= 577)) {
      if (!Object.hasOwn(odontoImages, "last_updated")) {
        setLoadingImages(true)
        loadimages()
      }
    }

  }, [])

  useEffect(() => {
    if (Object.keys(odontoImagesLS).length === 256) {
      setLoadingImages(false)
      setOdontoImagesLS({ ...odontoImagesLS, last_updated: new Date().toISOString() })
    }
  }, [odontoImagesLS])
  
  return <BlockUI
    blocked={loadingImages}
    template={(props) => <Stack direction={'column'}><ProgressSpinner /></Stack>}
  >
    <Toast ref={toast_ref} />
    {children}
  </BlockUI>
}
'use client';
import React, { FC, useEffect, useRef, useState } from 'react'
import dynamic from "next/dynamic";
import { saveAs } from 'file-saver';

const PDFDownloadLink = dynamic(
  () => import("@react-pdf/renderer").then((mod) => mod.PDFDownloadLink),
  {
    ssr: false,
    loading: () => <p>Loading...</p>,
  },
);
import { CasesInvoice, Invoice, TInvoice } from '../data/types'
import { useDebounce } from '@uidotdev/usehooks'
import InvoicePage from './InvoicePage'
import InvoiceCasesPage from './InvoiceCasesPage'
import FileSaver from 'file-saver'
import { pdf } from '@react-pdf/renderer';
import { Stack } from '@mui/material';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';

interface Props {
  data: Invoice | CasesInvoice
  setData(data: Invoice | CasesInvoice): void
  type : 'cases' | 'case'
}

const Download: FC<Props> = ({ data, setData,type }) => {
  const debounced = useDebounce(data, 1000)
  const [pdfData, setPdfData] = useState(debounced)
  const inputTxtRef = useRef(null)

  function handleInput(e: React.ChangeEvent<HTMLInputElement>) {
    console.log(e.target.files)
    if (!e.target.files?.length) return

    const file = e.target.files[0]

    file
      .text()
      .then((str: string) => {
        try {
          if (!(str.startsWith('{') && str.endsWith('}'))) {
            str = atob(str)
          }
          const d = JSON.parse(str)
          const dParsed = TInvoice.parse(d)
          console.info('parsed correctly')
          setData(dParsed)
        } catch (e) {
          console.error(e)
          return
        }
      })
      .catch((err) => console.error(err))
  }

  function handleSaveTemplate() {
    const blob = new Blob([JSON.stringify(debounced)], {
      type: 'text/plain;charset=utf-8',
    })
    FileSaver(blob, title + '.template')
  }
  console.log('&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&', debounced)
  const title = data.invoiceTitle ? data.invoiceTitle.toLowerCase() : 'invoice'
  const generatePDFDocument = async () => {
    const blob = await pdf(
      type==='case' ? <InvoicePage pdfMode={true} data={{ ...debounced }} />: <InvoiceCasesPage pdfMode={true} data={{ ...debounced }} />
    ).toBlob();

    console.log(blob);

    saveAs(blob, "facture");
  };
  function inputTxtOpen(event: MouseEvent<HTMLButtonElement, MouseEvent>): void {
    inputTxtRef.current.click()
  }

  return (
    // <div className={'download-pdf'}>
    <Stack direction={'row'} spacing={1} className='w-full' alignContent={'center'} alignItems={'center'} justifyContent={'center'}>
      <Button
        onClick={generatePDFDocument}
        aria-label="Sauvegarder la facture PDF"
        title="Sauvegarder la facture PDF"
        icon='pi pi-file-pdf'
        severity='warning'
      // className="download-pdf__pdf"
      />
      {/* <p className="text-small">Sauvegarder PDF</p> */}

      <Button
        onClick={handleSaveTemplate}
        aria-label="Sauvegarder la facture"
        title="Sauvegarder la facture"
        icon='pi pi-file-export'
        severity='info'

      // className="download-pdf__template_download"
      />
      {/* <p className="text-small">Sauvegarder Template</p> */}

      <label className="download-pdf__template_upload">
        <Button icon='pi pi-file-import' onClick={inputTxtOpen}
          aria-label="Ouvrir une facture"
          title="Ouvrir une facture"
        />
        <InputText ref={inputTxtRef} hidden type="file" accept=".json,.template" onChange={handleInput} />
      </label>
      {/* <p className="text-small">Importer Template</p> */}
    </Stack>
    // </div>
  )
}

export default Download


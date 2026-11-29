'use client';
import { FC, PropsWithChildren } from 'react'
import { Document as PdfDocument } from '@react-pdf/renderer'

interface Props {
  pdfMode?: boolean
}

const Document: FC<PropsWithChildren<Props>> = ({ pdfMode, children }) => {
  return (<>
    {
      pdfMode ? <PdfDocument creationDate={new Date()} creator='Prothesus' title='facture' pageLayout='singlePage' producer='Prothesus' author='Prothesus'>
        {children}
      </PdfDocument>
        :
        <>
          {children}
        </>
    }
  </>)
}

export default Document

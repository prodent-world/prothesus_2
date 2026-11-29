'use client';
import { FC, PropsWithChildren } from 'react'
import { View as PdfView } from '@react-pdf/renderer'
import compose from '../styles/compose'

interface Props {
  className?: string
  pdfMode?: boolean
  fixed? : boolean
  style?: object
}

const View: FC<PropsWithChildren<Props>> = ({ className,style, pdfMode,fixed, children }) => {
  return (
    <>
      {pdfMode ? (
        <PdfView fixed={fixed} style={{...compose('view ' + (className ? className : '')),...style}}>{children}</PdfView>
      ) : (
        <div className={'view ' + (className ? className : '')}>{children}</div>
      )}
    </>
  )
}

export default View

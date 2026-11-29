'use client';
import { FC, PropsWithChildren } from 'react'
import { Page as PdfPage } from '@react-pdf/renderer'
import compose from '../styles/compose'

interface Props {
  className?: string
  pdfMode?: boolean
}

const Page: FC<PropsWithChildren<Props>> = ({ className, pdfMode, children }) => {
  return (
    <>
      {pdfMode ? (
        <PdfPage  size="A4" style={{...compose('page ' + (className ? className : '')),
    // paddingVertical: 10,
    // paddingHorizontal: 10,
     fontSize: 11, paddingTop: 20, paddingLeft: 40, paddingRight: 40, lineHeight: 1.2, flexDirection: 'column'
        }}>
          {children}
        </PdfPage>
      ) : (
        <div className={' hover:border-dotted page ' + (className ? className : '')}>{children}</div>
      )}
    </>
  )
}

export default Page

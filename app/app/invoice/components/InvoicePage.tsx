'use client';
import { FC, useState, useEffect, useMemo } from 'react'
import { Invoice, ProductLine } from '../data/types'
import { initialInvoice, initialProductLine } from '../data/initialData'
import EditableInput from './EditableInput'
import EditableSelect from './EditableSelect'
import EditableTextarea from './EditableTextarea'
import EditableCalendarInput from './EditableCalendarInput'
import EditableFileImage from './EditableFileImage'
import countryList from '../data/countryList'
import Document from './Document'
import Page from './Page'
import View from './View'
import Text from './Text'
import { Font } from '@react-pdf/renderer'
import Download from './DownloadPDF'
import format from 'date-fns/format'
import { Text as PdfText } from '@react-pdf/renderer'
import useBarCodeGen from '@/utils/hooks/useBarCodeGen';


Font.register({
  family: 'Noto',
  fonts: [
    { src: 'https://fonts.gstatic.com/s/notoserif/v23/ga6daw1J5X9T9RW6j9bNVls-hfgvz8JcMofYTYf0D33Esw.woff2' },
    {
      src: 'https://fonts.gstatic.com/s/notoserif/v23/ga6daw1J5X9T9RW6j9bNVls-hfgvz8JcMofYTYf0D33Esw.woff2',
      fontWeight: 600,
    },
  ],
})

interface Props {
  data?: Invoice
  pdfMode?: boolean
  onChange?: (invoice: Invoice) => void
}

const InvoicePage: FC<Props> = ({ data, pdfMode, onChange }) => {
const genBarCode = ()=> {
  let code =''
  console.log(Object.entries(invoice).filter((entry)=> !['logo','logoWidth','productLines','notes','term','productLineQuantityAmount','productLineQuantityRate','productLineQuantity','productLineDescription'].includes(entry[0]) && !entry[0].includes('Label')))
  Object.entries(invoice).filter((entry)=> !['qr','qrWidth','logo','logoWidth','productLines','notes','term','productLineQuantityAmount','productLineQuantityRate','productLineQuantity','productLineDescription'].includes(entry[0]) && !entry[0].includes('Label')).forEach((entry)=> code += `#${entry[1]}`)
  return code
}
  const [invoice, setInvoice] = useState<Invoice>(data || { ...initialInvoice })
  const [subTotal, setSubTotal] = useState<number>(invoice.productLines.reduce((sum, { price }) => sum + price, 0))
  const [saleTax, setSaleTax] = useState<number>(subTotal ? (subTotal * 19) / 100 : 0)
  const [totalPrice, setTotalPrice] = useState(invoice.productLines.reduce((sum, { price }) => sum + price, 0) + saleTax)
  console.log("Rendering PDF --------------------------", data)
  const dateFormat = 'MMM dd, yyyy'
  // const invoiceDate = invoice.invoiceDate !== '' ? new Date(invoice.invoiceDate) : new Date()
  // const invoiceDueDate =
  //   invoice.invoiceDueDate !== ''
  //     ? new Date(invoice.invoiceDueDate)
  //     : new Date(invoiceDate.valueOf())

  // if (invoice.invoiceDueDate === '') {
  //   invoiceDueDate.setDate(invoiceDueDate.getDate() + 30)
  //   setInvoice({ ...invoice, invoiceDueDate: invoiceDueDate.toLocaleDateString('fr') })
  // }

  const handleChange = (name: keyof Invoice, value: string | number | Date) => {
    if (name !== 'productLines') {
      const newInvoice = { ...invoice }
      if (name === 'invoiceDueDate' && (typeof value === 'string')) {
        newInvoice[name] = value
      } else
      if (name === 'invoiceDate' && (typeof value === 'string')) {
        newInvoice[name] = value
        const invoiceDueDate =    new Date(value.split('/').reverse())        
        invoiceDueDate.setDate(invoiceDueDate.getDate() + 30)        
        newInvoice['invoiceDueDate'] = invoiceDueDate.toLocaleDateString('fr')
        console.log( value ,invoiceDueDate)
      } 
      
      else if (name === 'logoWidth' && typeof value === 'number') {
        newInvoice[name] = value
      }else if (name === 'qrWidth' && typeof value === 'number') {
        newInvoice[name] = value
      } 
      
      else if (name !== 'logoWidth' && (typeof value === 'string')) {
        newInvoice[name] = value
      }
      console.log(newInvoice)

      setInvoice({ ...newInvoice, qr: genBarCode() })
      
    }
  }

  const handleProductLineChange = (index: number, name: keyof ProductLine, value: string) => {
    const productLines = invoice.productLines.map((productLine, i) => {
      if (i === index) {
        const newProductLine = { ...productLine }
        if (name === 'act') {
          newProductLine[name] = value
        } else
          if (name === 'details') {
            newProductLine[name].materiaux = value
            // newProductLine[name].tint =value
          }
          else if (name === 'price') {
            newProductLine[name] = parseFloat(value)
          }
          else {
            if (
              value[value.length - 1] === '.' ||
              (value[value.length - 1] === '0' && value.includes('.'))
            ) {
              newProductLine[name] = value
            } else {
              const n = parseFloat(value)

              newProductLine[name] = (n ? n : 0).toString()
            }
          }

        return newProductLine
      }

      return { ...productLine }
    })

    setInvoice({ ...invoice, productLines: productLines,qr: genBarCode() })
  }

  const handleRemove = (i: number) => {
    const productLines = invoice.productLines.filter((_, index) => index !== i)

    setInvoice({ ...invoice, productLines,qr: genBarCode() })
  }

  const handleAdd = () => {
    const productLines = [...invoice.productLines, { ...initialProductLine }]

    setInvoice({ ...invoice, productLines ,qr: genBarCode()})
  }

  useEffect(() => {
    let subTotal = invoice.productLines.reduce((sum, { price }) => sum + price, 0)

    setSubTotal(subTotal)
    setTotalPrice(subTotal + saleTax)
    
  }, [invoice.productLines])
  useEffect(() => {
    const invoiceDueDate =    new Date(invoice.invoiceDate.split('/').reverse())        
    invoiceDueDate.setDate(invoiceDueDate.getDate() + 30)        
    setInvoice({...invoice,invoiceDueDate: invoiceDueDate.toLocaleDateString('fr'), qr: genBarCode()})
  }, [])

  useEffect(() => {
    const match = invoice.taxLabel.match(/(\d+)%/)
    const taxRate = match ? parseFloat(match[1]) : 0
    const saleTax = subTotal ? (subTotal * taxRate) / 100 : 0

    setSaleTax(saleTax)
    setTotalPrice(subTotal + saleTax)
    
  }, [subTotal, invoice.taxLabel])

  useEffect(() => {
    if (onChange) {
      onChange(invoice)
    }
    // setInvoice({...invoice, qr: genBarCode()})
  }, [onChange, invoice])

  return (
    <Document pdfMode={pdfMode}>
      <Page className="invoice-wrapper" pdfMode={pdfMode}>
        {!pdfMode && <Download type={'case'} data={invoice} setData={(d) => setInvoice(d)} />}

        <View className="flex" pdfMode={pdfMode}>
          <View className="w-pdf-33" pdfMode={pdfMode}>
            <EditableFileImage
              className="logo"
              placeholder="Logo"
              value={invoice.logo}
              width={invoice.logoWidth}
              pdfMode={pdfMode}
              onChangeImage={(value) => handleChange('logo', value)}
              onChangeWidth={(value) => handleChange('logoWidth', value)}
            />
            <EditableInput
              className="fs-18 bold"
              placeholder="Labo/Clinique"
              value={invoice.companyName}
              onChange={(value) => handleChange('companyName', value)}
              pdfMode={pdfMode}
            />
            <EditableInput
              placeholder="Praticien/Prothésiste"
              value={invoice.name}
              onChange={(value) => handleChange('name', value)}
              pdfMode={pdfMode}
            />
            <EditableInput
              placeholder="Adresse"
              value={invoice.companyAddress}
              onChange={(value) => handleChange('companyAddress', value)}
              pdfMode={pdfMode}
            />
            <EditableInput
              placeholder="Wilaya, Code postal"
              value={invoice.companyAddress2}
              onChange={(value) => handleChange('companyAddress2', value)}
              pdfMode={pdfMode}
            />
            <EditableSelect
              options={countryList}
              value={invoice.companyCountry}
              onChange={(value) => handleChange('companyCountry', value)}
              pdfMode={pdfMode}
            />
          </View>
          <View className="w-pdf-33" pdfMode={pdfMode}>
          <EditableFileImage
              className="logo p-4-8"
              placeholder="QR/BAR code"
              value={useBarCodeGen('qrcode',invoice.qr,false) ?? ''}
              width={invoice.qrWidth}
              pdfMode={pdfMode}
              onChangeImage={(value) => handleChange('qr', value)}
              onChangeWidth={(value) => handleChange('qrWidth', value)}
            />
          </View>
          <View className="w-pdf-33" pdfMode={pdfMode}>
            <EditableInput
              className="fs-30 right bold"
              placeholder="Facture"
              value={invoice.title}
              onChange={(value) => handleChange('title', value)}
              pdfMode={pdfMode}
            />
          </View>
        </View>

        <View className="flex mt-10" pdfMode={pdfMode}>
          <View className="w-pdf-55" pdfMode={pdfMode}>
            <EditableInput
              className="bold dark mb-5"
              value={invoice.billTo}
              onChange={(value) => handleChange('billTo', value)}
              pdfMode={pdfMode}
            />
            <EditableInput
              placeholder="NOM/Raison sociale Client"
              value={invoice.clientName}
              onChange={(value) => handleChange('clientName', value)}
              pdfMode={pdfMode}
            />
            <EditableInput
              placeholder="Adresse 1"
              value={invoice.clientAddress}
              onChange={(value) => handleChange('clientAddress', value)}
              pdfMode={pdfMode}
            />
            <EditableInput
              placeholder="Adresse 2, code postal"
              value={invoice.clientAddress2}
              onChange={(value) => handleChange('clientAddress2', value)}
              pdfMode={pdfMode}
            />
            <EditableSelect
              options={countryList}
              value={invoice.clientCountry}
              onChange={(value) => handleChange('clientCountry', value)}
              pdfMode={pdfMode}
            />
          </View>
          <View className="w-pdf-45" pdfMode={pdfMode}>
            <View className="flex mb-5" pdfMode={pdfMode}>
              <View className="w-pdf-40" pdfMode={pdfMode}>
                <EditableInput
                  className="bold"
                  value={invoice.invoiceTitleLabel}
                  onChange={(value) => handleChange('invoiceTitleLabel', value)}
                  pdfMode={pdfMode}
                />
              </View>
              <View className="w-pdf-60" pdfMode={pdfMode}>
                <EditableInput
                  placeholder="INV-12"
                  value={invoice.invoiceTitle}
                  onChange={(value) => handleChange('invoiceTitle', value)}
                  pdfMode={pdfMode}
                />
              </View>
            </View>
            <View className="flex mb-5" pdfMode={pdfMode}>
              <View className="w-pdf-40" pdfMode={pdfMode}>
                <EditableInput
                  className="bold"
                  value={invoice.invoiceDateLabel}
                  onChange={(value) => handleChange('invoiceDateLabel', value)}
                  pdfMode={pdfMode}
                />
              </View>
              <View className="w-pdf-60" pdfMode={pdfMode}>
                <EditableCalendarInput
                  value={invoice.invoiceDate !== '' ? new Date(invoice.invoiceDate.split('/').reverse()) : new Date()}
                  // selected={invoiceDate}
                  onChange={(date) =>
                    handleChange(
                      'invoiceDate',
                      date!.toLocaleDateString('fr'),
                    )
                  }
                  pdfMode={pdfMode}
                />
              </View>
            </View>
            <View className="flex mb-5" pdfMode={pdfMode}>
              <View className="w-pdf-40" pdfMode={pdfMode}>
                <EditableInput
                  className="bold"
                  value={invoice.invoiceDueDateLabel}
                  onChange={(value) => handleChange('invoiceDueDateLabel', value)}
                  pdfMode={pdfMode}
                />
              </View>
              <View className="w-pdf-60" pdfMode={pdfMode}>
                <EditableCalendarInput
                  value={invoice.invoiceDueDate !== '' ? new Date(invoice.invoiceDueDate.split('/').reverse()) : new Date()}
                  // selected={invoiceDueDate}
                  onChange={(date) =>
                    handleChange(
                      'invoiceDueDate',
                      date!.toLocaleDateString('fr')
                    )
                  }
                  pdfMode={pdfMode}
                />
              </View>
            </View>
          </View>
        </View>
        {/* TABLE HEADER ###################################################### */}
        <View className="flex mt-10 bg-dark" pdfMode={pdfMode}>
          <View className="w-pdf-45 p-4-8" pdfMode={pdfMode}>
            <EditableInput
              className="white bold"
              value={invoice.productLineDescription}
              onChange={(value) => handleChange('productLineDescription', value)}
              pdfMode={pdfMode}
            />
          </View>
          <View className="w-pdf-13 p-4-8" pdfMode={pdfMode}>
            <EditableInput
              className="white bold left"
              value={invoice.productLineQuantity}
              onChange={(value) => handleChange('productLineQuantity', value)}
              pdfMode={pdfMode}
            />
          </View>
          <View className="w-pdf-22 p-4-8" pdfMode={pdfMode}>
            <EditableInput
              className="white bold"
              value={'Matériau'}
              onChange={(value) => handleChange('productLineQuantity', value)}
              pdfMode={pdfMode}
            />
          </View>
          <View className="w-pdf-20 p-4-8" pdfMode={pdfMode}>
            <EditableInput
              className="white bold right"
              value={invoice.productLineQuantityRate}
              onChange={(value) => handleChange('productLineQuantityRate', value)}
              pdfMode={pdfMode}
            />
          </View>
        </View>
        {/* TABLE ROWS ######################################################## */}
        {invoice.productLines.map((productLine, i) => {
          return (
            <View key={i} className="row flex" pdfMode={pdfMode}>
              <View className="w-pdf-45 p-4-8" pdfMode={pdfMode}>
                <EditableTextarea
                  className="dark"
                  rows={1}
                  placeholder="Intitulé du soin"
                  value={productLine.act}
                  onChange={(value) => handleProductLineChange(i, 'act', value)}
                  pdfMode={pdfMode}
                  style={{ fontSize: 10 }}
                />
              </View>
              <View className="w-pdf-13 p-4-8" pdfMode={pdfMode}>
                <EditableInput
                  className="dark"
                  value={`${productLine.tooth_id}`}
                  onChange={(value) => handleProductLineChange(i, 'tooth_id', value)}
                  pdfMode={pdfMode}
                  style={{ fontSize: 10, textAlign: 'center' }}
                />
              </View>
              <View className="w-pdf-22 p-4-8" pdfMode={pdfMode}>
                <EditableInput
                  className="dark"
                  value={productLine.details.materiaux}
                  onChange={(value) => handleProductLineChange(i, 'details', value)}
                  pdfMode={pdfMode}
                  style={{ wordBreak: 'break-word', fontSize: 10, backgroundColor: '' }}
                />
              </View>
              <View className="w-pdf-20 p-4-8" pdfMode={pdfMode}>
                <EditableInput
                  className="dark right"
                  value={productLine.price.toFixed(2)}
                  onChange={(value) => handleProductLineChange(i, 'price', value)}
                  pdfMode={pdfMode}
                  style={{ fontSize: 12, backgroundColor: '' }}
                />
              </View>
              {!pdfMode && (
                <button
                  className="link row__remove"
                  aria-label="Remove Row"
                  title="Remove Row"
                  onClick={() => handleRemove(i)}
                >
                  <i className="pi pi-times-circle text-orange-400"></i>
                </button>
              )}
            </View>
          )
        })}
        {/* ---------- ######################################################## */}
        {/* SubTotal TAX TOTAL################################################# */}
        <View className="flex" pdfMode={pdfMode}>
          <View className="w-pdf-50 mt-10" pdfMode={pdfMode}>
            {!pdfMode && (
              <button className="link" onClick={handleAdd}>
                <i className="pi pi-plus-circle text-green-600 mr-0"></i>
                Ajouter une ligne
              </button>
            )}
          </View>
          <View className="w-pdf-50 mt-0" pdfMode={pdfMode}>
            <View className="flex" pdfMode={pdfMode}>
              <View className="w-pdf-50 p-0" pdfMode={pdfMode}>
                <EditableInput
                  value={invoice.subTotalLabel}
                  onChange={(value) => handleChange('subTotalLabel', value)}
                  pdfMode={pdfMode}
                />
              </View>
              <View className="w-pdf-50 pr-2" pdfMode={pdfMode}>
                <Text className="right bold dark" pdfMode={pdfMode} style={{ fontSize: 12 }}>
                  {subTotal?.toFixed(2) || '0.00'}
                </Text>
              </View>
            </View>
            <View className="flex" pdfMode={pdfMode}>
              <View className="w-pdf-50 p-0" pdfMode={pdfMode}>
                <EditableInput
                  value={invoice.taxLabel}
                  onChange={(value) => handleChange('taxLabel', value)}
                  pdfMode={pdfMode}
                />
              </View>
              <View className="w-pdf-50 pr-2" pdfMode={pdfMode}>
                <Text className="right bold dark" pdfMode={pdfMode} style={{ fontSize: 12 }}>
                  {saleTax?.toFixed(2)}
                </Text>
              </View>
            </View>
            <View className="flex bg-gray pr-2" pdfMode={pdfMode}>
              <View className="w-pdf-50 p-0" pdfMode={pdfMode}>
                <EditableInput
                  className="bold"
                  value={invoice.totalLabel}
                  onChange={(value) => handleChange('totalLabel', value)}
                  pdfMode={pdfMode}
                />
              </View>
              <View className="w-pdf-50 pr-0 flex" pdfMode={pdfMode}>
                <EditableInput
                  className="dark bold right ml-20"
                  value={invoice.currency}
                  onChange={(value) => handleChange('currency', value)}
                  pdfMode={pdfMode}
                />
                <Text className="right bold dark pr-4" pdfMode={pdfMode}>
                  {totalPrice.toFixed(2)}
                </Text>
              </View>
            </View>
          </View>
        </View>
        {/* ---------- ######################################################## */}
        {/* Notes & conditions################################################# */}
        <View className="mt-10" pdfMode={pdfMode}>
          <EditableInput
            className="bold w-pdf-100"
            value={invoice.notesLabel}
            onChange={(value) => handleChange('notesLabel', value)}
            pdfMode={pdfMode}
          />
          <EditableTextarea
            className="w-pdf-100"
            rows={2}
            value={invoice.notes}
            onChange={(value) => handleChange('notes', value)}
            pdfMode={pdfMode}
          />
        </View>
        <View className="mt-10" pdfMode={pdfMode}>
          <EditableInput
            className="bold w-pdf-100"
            value={invoice.termLabel}
            onChange={(value) => handleChange('termLabel', value)}
            pdfMode={pdfMode}
          />
          <EditableTextarea
            className="w-pdf-100"
            rows={2}
            value={invoice.term}
            onChange={(value) => handleChange('term', value)}
            pdfMode={pdfMode}
          />
        </View>

        <View
          fixed={true}
          style={{
            position: 'absolute',
            fontSize: 8,
            bottom: 10,
            left: 0,
            right: 0,
            textAlign: 'center',
            color: 'grey',
          }}
          className="flex row-top"
          pdfMode={pdfMode}
        >
          <PdfText style={{
            // position: 'absolute',
            fontSize: 8,
            width: '100%',
            // bottom: 10,
            left: 0,
            right: 0,
            textAlign: 'center',
            color: 'grey',
          }} render={({ pageNumber, totalPages }) => (
            `${invoice.companyName} | ${invoice.invoiceTitle} - ${invoice.invoiceDate} | page ${pageNumber} / ${totalPages}`
          )} /></View>
      </Page>
    </Document>
  )
}

export default InvoicePage

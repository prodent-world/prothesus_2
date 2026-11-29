'use client';
import InvoicePage from "@/app/app/invoice/components/InvoicePage";
import { PDFViewer } from "@react-pdf/renderer";

const InvoicePageEdit = () => {

    return    <div className="grid  " style={{ height:'calc(100vh - 100px)',margin: '30px auto 50px', width: '870px'}}>
        <div className="col-12 h-full">
            {/* <PDFViewer className="w-full  h-full"> */}
                <InvoicePage pdfMode={false}/>
            {/* </PDFViewer>  */}
        </div>
    </div>
    
}
export default InvoicePageEdit;
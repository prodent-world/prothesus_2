'use client';
import { PDFViewer } from "@react-pdf/renderer";
// import Invoice from "./InvoiceCaseDetails";
import InvoicePage from "./components/InvoicePage";

const InvoiceCaseDetails = ({data,pdfMode}:{data:any,pdfMode:boolean}) => {

    return    <div className="grid  " style={{ height:'calc(100vh - 100px)',margin: '30px auto 50px', width: '870px'}}>
        <div className="col-12 h-full">
            {/* <PDFViewer className="w-full  h-full"> */}
                <InvoicePage data={data ? data : null} pdfMode={pdfMode ? pdfMode: false}/>
            {/* </PDFViewer>  */}
        </div>
    </div>
    
}
export default InvoiceCaseDetails;
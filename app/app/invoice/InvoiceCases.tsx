'use client';
import InvoiceCasesPage from "./components/InvoiceCasesPage";

const InvoiceCases = ({data,pdfMode}:{data:any,pdfMode:boolean}) => {

    return    <div className="grid  " style={{ height:'calc(100vh - 100px)',margin: '30px auto 50px', width: '870px'}}>
        <div className="col-12 h-full">
            {/* <PDFViewer className="w-full  h-full"> */}
                <InvoiceCasesPage data={data ? data : null} pdfMode={pdfMode ? pdfMode: false}/>
            {/* </PDFViewer>  */}
        </div>
    </div>
    
}
export default InvoiceCases;
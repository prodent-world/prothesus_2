'use client';

import { useState } from 'react';

import { createClient } from '@/utils/supabase/client';
import { Card } from 'primereact/card';
import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import { ProgressSpinner } from 'primereact/progressspinner';
import { Tag } from 'primereact/tag';
import useSWR from 'swr';
import OdontoGraph from '../(components)/OdontoGraph';
import BlockViewer from '../(components)/BlockViewer';
import { Accordion, AccordionTab } from 'primereact/accordion';
import ability from '@/app/ability';

const CaseDetails = ({ params }: { params: { case_id: number, extra: any } }) => {
    const [visible, setVisible] = useState(false);

    const [numPages, setNumPages] = useState(0);
    const [pageNumber, setPageNumber] = useState(1);
    const [case_, setCase] = useState(params.extra);
    function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
        setNumPages(numPages);
        setPageNumber(1);
    }
    function changePage(offset: number) {
        setPageNumber(prevPageNumber => prevPageNumber + offset);
    }

    function previousPage() {
        changePage(-1);
    }

    function nextPage() {
        changePage(1);
    }
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const supabase = createClient();

    if (params.case_id) {
        const { data, error, isLoading } = useSWR('/test0/cases/s', async () => {
            const { data, error } = await supabase.from("cases").select(
                `
            *,
            clinic:clinic_id(name),
            laboratory:laboratory_id(*),
            odonto:cases_acts(*) 
        `
            ).eq('id', params.case_id).limit(1).single()
            // eslint-disable-next-line no-console
            console.log("CASE PREVIEWS", params.case_id, data);
            setCase(data)
            if (!error)
                return data
            else return []

        });
    }



    console.log("detail", case_)
    return (
        <div className="grid">
            {/* {isLoading && <ProgressSpinner style={{ width: '50px', height: '50px' }} strokeWidth="8" fill="var(--surface-ground)" animationDuration=".5s" />} */}
            {/* {error && <div>{error.response?.case_?.detail}</div>} */}
            {/* {!(isLoading && error) &&  */}
            <div className="col-12">
                <BlockViewer
                    header={`Cas n° ${case_?.id}`}
                    containerClassName="surface-0 px-4 py-4 md:px-6 lg:px-8"
                    status={case_?.status}
                    payment_status={case_?.payment_status || 'A Régler'}
                >
                    <div className="surface-0">
                        
                            <Accordion multiple activeIndex={[0,1,2]}>
                                <AccordionTab header="Détails" >
                                <ul className="list-none p-0 m-0">
                                    <li className="flex align-items-center py-3 px-2 flex-wrap">
                                        <div className="text-500 w-6 md:w-2 font-medium">Patient</div>
                                        <div className="text-900 w-full md:w-8 md:flex-order-0 flex-order-1">
                                            {/* <Chip label={data.type} className="mr-2" /> */}
                                            {/* <Chip label="Crime" className="mr-2" />                                    
                                <Chip label="Drama" className="mr-2" />
                                <Chip label="Thriller" /> */}
                                            {`${case_?.first_name_patient} ${case_?.last_name_patient}`}
                                        </div>
                                        {/* <div className="w-6 md:w-2 flex justify-content-end">
                                <Button label="Edit" icon="pi pi-pencil" className="p-button-text" />
                            </div> */}
                                    </li>
                                    <li className="flex align-items-center py-3 px-2 border-top-1 border-300 flex-wrap">
                                        <div className="text-500 w-6 md:w-2 font-medium">Laboratoire</div>
                                        <div className="text-900 w-full md:w-8 md:flex-order-0 flex-order-1"> {`${case_?.laboratory?.name}`}</div>
                                    </li>
                                    <li className="flex align-items-center py-3 px-2 border-top-1 border-300 flex-wrap">
                                        <div className="text-500 w-6 md:w-2 font-medium">Clinique</div>
                                        <div className="text-900 w-full md:w-8 md:flex-order-0 flex-order-1"> {`${case_?.clinic?.name}`}</div>
                                    </li>
                                    <li className="flex align-items-center py-3 px-2 border-top-1 border-300 flex-wrap">
                                        <div className="text-500 w-6 md:w-2 font-medium">Prix</div>
                                        <div className="text-900 w-full md:w-8 md:flex-order-0 flex-order-1"> {`${case_?.payment_price?.toFixed(2)} DA`}</div>
                                    </li>
                                    </ul>
                                </AccordionTab>
                                <AccordionTab header="OdontoGraphe">
                                    <div className="w-full flex flex-row justify-content-center py-3 px-2 flex-wrap">
                                        <OdontoGraph className='w-full' read_only={true} data={case_?.odonto}></OdontoGraph>
                                    </div>
                                </AccordionTab>
                                <AccordionTab header="Travaux">
                                    <div className="flex flex-row justify-content-center py-3 px-2 flex-wrap">
                                        <Card className='w-full'>
                                            <DataTable paginator rows={5} rowsPerPageOptions={[2, 5, 10, 25, 50, 70, 90, 120]} rowHover resizableColumns showHeaders stripedRows showGridlines scrollable value={case_?.odonto} responsiveLayout="scroll" className='w-full'>
                                                {/* <Column align={'center'} field="case_id" header="Cas" sortable></Column> */}
                                                <Column field="act" header={`Soin (${case_?.odonto?.length})`} sortable></Column>
                                                <Column align={'center'} field="tooth_id" header="N° Dent" body={""} sortable></Column>
                                                <Column field="created_at" header="Date" body={(data, options) => new Date(data.created_at).toLocaleString('fr')} sortable></Column>
                                                {ability.can('read','cases_price') && <Column field="price" header="Tarif" body={""} sortable></Column>}
                                                <Column align={'center'} field="details.teinte" header="Teinte" body={(data) => data.details ? <Tag severity={'info'} style={{ width: "6rem" }} value={data.details.teinte}></Tag> : ''} sortable></Column>
                                                <Column align={'center'} field="details.materiaux" header="Matériaux" body={(data) => data.details ? <Tag severity={'warning'} value={data.details.materiaux}></Tag> : ''} sortable></Column>
                                            </DataTable>
                                        </Card>
                                    </div>
                                </AccordionTab>
                                {/* <li className="flex align-items-center py-3 px-2 border-top-1 border-300 flex-wrap"> */}
                                    {/* <TabView>

                                    <TabPanel header={$MissionSerializerRead.properties["staff"].title} leftIcon="pi pi-user mr-2">

                                        <ul>{mission?.data.staff?.staff.map((user, idx) => <a key={user.email + mission?.data.code} href={"mailto:" + user.email}><li>{user.last_name} {user.first_name}</li></a>) || 'No Data'}</ul>
                                    </TabPanel>
                                    <TabPanel header={"Assistants"} rightIcon="pi pi-user ml-2">

                                        <ul>{mission?.data.staff?.assistants.map((user, idx) => <a key={user.email + mission?.data.code} href={"mailto:" + user.email}><li>{user.last_name} {user.first_name}</li></a>) || 'No Data'}</ul>

                                    </TabPanel>
                                    <TabPanel header="Lettre" leftIcon="pi pi-file-word mr-2" rightIcon="pi pi-file-pdf ml-2">
                                        <Button icon="pi pi-check" rounded onClick={() => setVisible(true)} disabled={mission?.data.document === null} />
                                        <Sidebar key={mission?.data.id} header={<h2>Lettre de mission : {mission?.data.code}</h2>} visible={visible} onHide={() => setVisible(false)} className="w-full md:w-9 lg:w-8">

                                            <div className="flex flex-column	align-items-center justify-content-center gap-1">
                                                {mission?.data.document !== null ?
                                                    <Document
                                                        file={mission?.data.document}
                                                        onLoadSuccess={onDocumentLoadSuccess}
                                                    >
                                                        <Page pageNumber={pageNumber} />
                                                    </Document> : <p>No Document</p>}
                                                <div className='flex flex-column	align-items-center justify-content-center gap-1' >
                                                    <p>
                                                        Page {pageNumber || (numPages ? 1 : '--')} of {numPages || '--'}
                                                    </p>
                                                    <div className='flex flex-row	align-items-center justify-content-center gap-1' >
                                                        <Button
                                                            type="button"
                                                            disabled={pageNumber <= 1}
                                                            onClick={previousPage}
                                                        >
                                                            Previous
                                                        </Button>
                                                        <Button
                                                            type="button"
                                                            disabled={pageNumber >= numPages}
                                                            onClick={nextPage}
                                                        >
                                                            Next
                                                        </Button>
                                                    </div>
                                                </div>
                                            </div>
                                        </Sidebar>
                                    </TabPanel>          </TabView> */}
                                {/* </li> */}
                            </Accordion>
                        
                    </div>
                </BlockViewer>
            </div>
        </div>
    );
};

export default CaseDetails;

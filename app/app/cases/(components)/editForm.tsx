'use client';

import { Cases, CasesComments, Clinics, Laboratories, Patients, Users } from '@/types/schema';
import { createClient } from '@/utils/supabase/client';
import { Box, Stack, Typography } from '@mui/material';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Stepper from '@mui/material/Stepper';
import { MRT_EditActionButtons, MRT_RowData, MRT_TableInstance, type MRT_Row } from 'material-react-table';
import { Button } from 'primereact/button';
import { Calendar } from 'primereact/calendar';
import { Dropdown } from 'primereact/dropdown';
import { FileUpload, FileUploadHandlerEvent } from 'primereact/fileupload';
import { ProgressSpinner } from 'primereact/progressspinner';
import { Sidebar } from 'primereact/sidebar';
import React, { LegacyRef, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { StlViewer } from "react-stl-viewer";
import useSWR from 'swr';
import OdontoGraph from './OdontoGraph';
import { InputText } from 'primereact/inputtext';
import { FileUploadFilesEvent } from 'primereact/fileupload';
import { createDriveFolder, retrieveDriveFolderFiles, uploadToGooglDrive } from '@/utils/gdrive/uploader1';
import { DataTable, DataTableRowMouseEvent } from 'primereact/datatable';
import { Column, ColumnEditorOptions, ColumnEvent } from 'primereact/column';
import { InputNumber } from 'primereact/inputnumber';
import { confirmPopup } from 'primereact/confirmpopup';
import { Tag } from 'primereact/tag';
import { ChatWidget } from '@/components/ChatWidget';
import { Avatar, ChatContainer, ConversationHeader, Message, MessageInput, MessageList, TypingIndicator } from '@chatscope/chat-ui-kit-react';
import { InputTextarea } from 'primereact/inputtextarea';
import { AuthSession } from '@supabase/supabase-js';

interface ToothAct {
    act: string;
    price: number;
    act_id: number;
    ngraph: number;
    case_id: number;
    tooth_id: number;
    created_at: string;
}
interface DropdownItem {
    name: string;
    code: string | number;
}
export default function CaseEditForm<T>(props: {
    internalEditComponents: ReactNode[]; row: MRT_Row<T extends MRT_RowData ? any : any>; table: MRT_TableInstance<T extends MRT_RowData ? any : any>;
}) {
    const case_sample = {

        "clinic_id": 0,
        "delivery_request_date": new Date().toISOString(),
        "status": "Nouveau",
        "laboratory_id": 0,
        "ndiag": 40,
        "first_name_patient": "",
        "last_name_patient": "",
        "payment_type": "Espèces",
        "payment_price": 0,
        "payment_status": "A régler",
        "note": "RAS",
        "PopupProth": 0,
        "PopupPrat": 0,
        "praticien": "",
        "gdrive_folder_id": null,
        "gdrive_files": [],
        "NPraticien": null,
        "odonto": []
    }
    const [newCase, setNewCase] = useState(case_sample);
    const [validationErrors, setValidationErrors] = useState<
        Record<string, string | undefined>
    >({});
    const supabase = createClient();
    const fileUploaderRef = useRef<FileUpload | undefined>()
    const dtRef = useRef<DataTable<any>>()
    const steps = ['Détails', 'Odontogramme', 'Médias'];
    const [supaSession, setSupaSession] = useState<AuthSession | null>(null);

    const { data: clinics_data, error: clinics_error, isLoading: clinics_isLoading } = useSWR('/test0/clinics', async () => {
        const { data, error } = await supabase.from("clinics").select(
            `
           *
            `
        )
        // eslint-disable-next-line no-console
        console.log("clinics", data);
        if (!error)
            return data
        else return []
    });
    const { data: labs_data, error: labs_error, isLoading: labs_isLoading } = useSWR('/test0/labs', async () => {
        const { data, error } = await supabase.from("laboratories").select(
            `
           *
            `
        )
        // eslint-disable-next-line no-console
        console.log("labs", data);
        if (!error)
            return data
        else return []
    });
    const { data: cases_comments_data, mutate, error: cases_comments_error, isLoading: cases_comments_isLoading } = useSWR('/test0/case_comments', async () => {
        const { data, error } = await supabase.from("cases_comments").select(
            `
           *,
           user_info:user(first_name,last_name)
            `
        )
        // eslint-disable-next-line no-console
        console.log("cases_comments", data);
        if (!error)
            return data
        else return []

    });
    const labs_list: readonly Laboratories[] | undefined = useMemo(
        () => labs_data,
        [labs_data]
    );

    const [editVisible, setEditVisible] = useState(true);
    const [dropdownItemPaymentStatus, setDropdownItemPaymentStatus] = useState<DropdownItem | null>(props.row.id !== "mrt-row-create" ? { "name": props.row.original.payment_status, "code": props.row.original.payment_status } : { "name": 'A régler', "code": 'A régler' });
    const [casePrice, setCasePrice] = useState<number | null>(props.row.id !== "mrt-row-create" ? props.row.original.payment_price : 0);
    const [dropdownItemStatus, setDropdownItemStatus] = useState<DropdownItem | null>({ "name": props.row.original.status || 'Nouveau', "code": props.row.original.status || 'Nouveau' });
    const [dropdownItemClinic, setDropdownItemClinic] = useState<DropdownItem | null>(props.row.id !== "mrt-row-create" ? { "name": props.row.original.clinic.name || '', "code": props.row.original.clinic_id } : { "name": supaSession?.user.app_metadata.clinic_name, "code": supaSession?.user.app_metadata.clinic });
    const [dropdownItemLab, setDropdownItemLab] = useState<DropdownItem | null>(props.row.id === "mrt-row-create" ? null : { "name": props.row.original.laboratory.name || '', "code": props.row.original.laboratory_id });
    const [dropdownItemPraticien, setDropdownItemPraticien] = useState<string | undefined>(props.row.id === "mrt-row-create" ? `` : props.row.original.praticien);
    const [dropdownItemPatient, setDropdownItemPatient] = useState(props.row.id === "mrt-row-create" ? undefined : `${props.row.original.first_name_patient} ${props.row.original.last_name_patient}`);
    const [deliveryDate, setDeliveryDate] = useState<Date | null | undefined>(new Date());
    const [odontoData, setOdontoData] = useState(props.row.id === "mrt-row-create" ? [] : props.row.original.odonto);
    const [caseComments, setCaseComments] = useState(cases_comments_data?.filter((comment) => comment.case_id === props.row.original.id))
    const [rowToothHover, setRowToothHover] = useState<number>(0);
    const handNewCase = (field_key: string, value: any) => {
        setNewCase({ ...newCase, [field_key]: value })
    }
    const handleClinicChange = (val: DropdownItem | null) => {
        console.log('handleClinicChange', val)
        setDropdownItemClinic(val)
        handNewCase('clinic_id', val?.code)
        props.row._valuesCache = { ...props.row._valuesCache, ...{ 'clinic_id': val?.code } }
    }
    const handlePatientChange = (val: string | undefined) => {
        console.log('handlePatientChange', val)
        setDropdownItemPatient(val)
        console.log(newCase)
        props.row._valuesCache = { ...props.row._valuesCache, ...{ 'last_name_patient': val?.split(' ')?.[0] || 'Nom', 'first_name_patient': val?.split(' ')?.[1] || 'Prénom' } }
    }
    const handlePraticienChange = (val: string | undefined) => {
        console.log('handlePraticienChange', val)
        setDropdownItemPraticien(val)
        props.row._valuesCache = { ...props.row._valuesCache, ...{ 'praticien': val } }
    }
    const handleLabChange = (val: DropdownItem | null) => {
        console.log('handleLabChange', val)
        setDropdownItemLab(val)
        props.row._valuesCache = { ...props.row._valuesCache, ...{ 'laboratory_id': val?.code } }
    }
    const handleDateDeliveryChange = (val: Date | null) => {
        console.log('handleDateDeliveryChange', val)
        setDeliveryDate(val)
        props.row._valuesCache = { ...props.row._valuesCache, ...{ 'delivery_request_date': val } }
    }
    const handleStatusChange = (val: DropdownItem | null) => {
        console.log('handleStatusChange', val)
        setDropdownItemStatus(val)
        props.row._valuesCache = { ...props.row._valuesCache, ...{ 'status': val.name } }
    }
    const handlePaymentStatusChange = (val: DropdownItem | null) => {
        console.log('handlePaymentStatusChange', val)
        setDropdownItemPaymentStatus(val)
        props.row._valuesCache = { ...props.row._valuesCache, ...{ 'payment_status': val.name } }
    }
    const handlePaymentPriceChange = (val: number | null) => {
        console.log('handlePaymentPriceChange', val)
        setCasePrice(val)
        props.row._valuesCache = { ...props.row._valuesCache, ...{ 'payment_price': val } }
    }
    const handleOdontoDataChange = (val: Object[]) => {
        console.log('handleOdontoDataChange', val)
        setOdontoData(val)
        props.row._valuesCache = { ...props.row._valuesCache, 'odonto': val }
        let payment_price = 0;
        val.forEach((act) => {
            payment_price += act.price
        });
        console.log('handleOdontoDataChange', payment_price)

        setCasePrice(payment_price)
        props.row._valuesCache = { ...props.row._valuesCache, ...{ 'payment_price': payment_price } }
    }

    useEffect(() => {
        const getSession = async () => {
            const { data, error } = await supabase.auth.getSession()
            if (data.session) {
                setSupaSession(data.session)
                console.log("~~~~~~~~~~~~~~~~~~~~~~~~~@@@@@@@@", data.session)
            }
        }
        getSession()
    }, [])
    ///////////////////////////////////////////
    const getSeverity = (status: string) => {
        switch (status) {
            case 'En cours':
                return 'success';
            case 'Nouveau':
                return 'warning';
            case 'Essai 1':
                return 'zviti';
            case 'Essai Biscuit':
                return 'horr';
            case 'Terminé':
                return 'danger';
            case 'Livraison PMMA':
                return 'pmma';
            case 'Livraison':
                return 'info';
            default:
                return null;
        }
    }
    const selectedStatusTemplate = (option: any, props_: DropdownProps) => {
        if (option) {
            return (
                <div className="flex align-items-center">
                    <Tag severity={getSeverity(option.name)} className='w-full' value={option.name}></Tag>
                </div>
            );
        }

        return <span>{props_.placeholder}</span>;
    };
    const statusOptionTemplate = (option: any) => {
        return (
            <div className="flex align-items-center align-content-center w-full">
                <Tag severity={getSeverity(option.name)} className='w-full' value={option.name}></Tag>
            </div>
        );
    };
    ///////////////////////////////////////////////////////////////////////////
    const [activeStep, setActiveStep] = React.useState(0);

    const [skipped, setSkipped] = React.useState(new Set<number>());

    const isStepOptional = (step: number) => {
        return step === 3;
    };

    const isStepSkipped = (step: number) => {
        return skipped.has(step);
    };

    const handleNext = () => {
        let newSkipped = skipped;
        if (isStepSkipped(activeStep)) {
            newSkipped = new Set(newSkipped.values());
            newSkipped.delete(activeStep);
        }
        if (activeStep === steps.length - 1) {
            props.row.id === "mrt-row-create" ? props.table.setCreatingRow(null) : props.table.setEditingRow(null); window.oncontextmenu = () => true;
            setEditVisible(false);
        }
        setActiveStep((prevActiveStep) => prevActiveStep + 1);
        setSkipped(newSkipped);
    };

    const handleBack = () => {
        setActiveStep((prevActiveStep) => prevActiveStep - 1);
    };

    const handleSkip = () => {
        if (!isStepOptional(activeStep)) {
            // You probably want to guard against something like this,
            // it should never occur unless someone's actively trying to break something.
            throw new Error("You can't skip a step that isn't optional.");
        }

        setActiveStep((prevActiveStep) => prevActiveStep + 1);
        setSkipped((prevSkipped) => {
            const newSkipped = new Set(prevSkipped.values());
            newSkipped.add(activeStep);
            return newSkipped;
        });
    };

    const handleReset = () => {
        setActiveStep(0);
    };
    ///////////////////////////////////////////////////////////////////
    useEffect(() => {
        setCaseComments(cases_comments_data?.filter((comment) => comment.case_id === props.row.original.id))
    }, [cases_comments_data]);
    useEffect(() => {
        handleDateDeliveryChange(deliveryDate!)
    }, []);
    useEffect(() => {
        setDropdownItemClinic({ "name": supaSession?.user.app_metadata.clinic_name, "code": supaSession?.user.app_metadata.clinic })
        handleClinicChange({ "name": supaSession?.user.app_metadata.clinic_name, "code": supaSession?.user.app_metadata.clinic })
    }, [supaSession]);
    ///////////////////////////////////////////////////////////////////////////
    const onSend = async (innerHtml: string, textContent: string, innerText: string, nodes: NodeList) => {

        console.log("ChatWidget")
        const { data, error } = await supabase.from('cases_comments').insert(
            {
                case_id: props.row.original.id,
                comment: textContent,

            }
        ).select("*,user_info:user(first_name,last_name)");
        console.log("Chat", data)
        if (data) {
            // mutate(data)
            setCaseComments([...caseComments, ...data])
            console.log("Chat", data)

        }
        if (error) {
            console.log("Chat", error)
        }
    }
    const customUploader = async (event: FileUploadHandlerEvent) => {
        console.log("#DRIVE#############################", event)
        const results = await retrieveDriveFolderFiles();
        console.log(results);
        // if (props.row.original.id) {
        //     console.log(props.row.original.gdrive_folder_id)
        //     event.files.forEach(async (file: File, idx) => {
        //         const formData = new FormData()
        //         formData.append("file", file as File);
        //         formData.append("folder_id", props.row.original.gdrive_folder_id);
        //         const result = await uploadToGooglDrive(formData)
        //         console.log(fileUploaderRef.current)
        //         fileUploaderRef.current?.setUploadedFiles([...fileUploaderRef.current?.getUploadedFiles(), file])
        //         fileUploaderRef.current?.setFiles([...fileUploaderRef.current?.getFiles().splice(fileUploaderRef.current?.getFiles().indexOf(file))])
        //         setOdontoMedias([...odontoMedias, result])
        //         console.log(result)
        //     })
        // }
        // else {
        //     const folder = await createDriveFolder(`${props.row.original.id}`);
        //     folder && supabase.from('cases').update({ gdrive_folder_id: folder.id }).eq('id', props.row.original.id)
        //     folder && event.files.forEach(async (file: File, idx) => {
        //         const formData = new FormData()
        //         formData.append("file", file as File);
        //         formData.append("folder_id", folder.id as string);
        //         const result = await uploadToGooglDrive(formData)
        //         console.log(fileUploaderRef.current)
        //         fileUploaderRef.current?.setUploadedFiles([...fileUploaderRef.current?.getUploadedFiles(), file])
        //         fileUploaderRef.current?.setFiles([...fileUploaderRef.current?.getFiles().splice(fileUploaderRef.current?.getFiles().indexOf(file))])
        //         setOdontoMedias([...odontoMedias, result])
        //         console.log(result)
        //     })
        // }
    };
    const confirmDeleteAct = (act: ToothAct, event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
        confirmPopup({
            target: event.currentTarget,
            message: 'Voulez vous supprimer l\'enregistrement ?',
            acceptLabel: 'OUI',
            rejectLabel: 'Non',
            closeOnEscape: true,
            dismissable: true,
            // defaultFocus: 'reject',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                let _acts = odontoData.filter((act_: ToothAct) => act !== act_);
                setOdontoData(_acts);
                let payment_price = 0;
                _acts.forEach((act: ToothAct) => {
                    payment_price += act.price
                });
                setCasePrice(payment_price)
            },
            reject: () => { }
        });

    };
    const actionBodyTemplate = (rowData: any) => {
        return (
            <React.Fragment>
                <Button icon="pi pi-trash" rounded outlined severity="danger" onClick={(e) => confirmDeleteAct(rowData, e)} />
            </React.Fragment>
        );
    };
    const onCellEditComplete = (e: ColumnEvent) => {
        console.log(e)
        let { rowData, newValue, field, originalEvent: event } = e;
        if (field === "price")
            rowData[field] = newValue
        if (field == "details.teinte")
            if (rowData[field.split('.')[0]])

                rowData[field.split('.')[0]].teinte = newValue
            else rowData[field.split('.')[0]] = { teinte: newValue, materiaux: '' }

        if (field == "details.materiaux")
            if (rowData[field.split('.')[0]])

                rowData[field.split('.')[0]].materiaux = newValue
            else rowData[field.split('.')[0]] = { materiaux: newValue, teinte: '' }
        console.log(rowData)
        handleOdontoDataChange(odontoData)
    }
    if (labs_isLoading && clinics_isLoading) return (<ProgressSpinner style={{ width: '50px', height: '50px' }} strokeWidth="8" fill="var(--surface-ground)" animationDuration=".5s" />)
    if (labs_error) return (<div>{labs_error.message}</div>)

    return (
        <div className='flex justify-content-center' style={{ zIndex: '1302 !important' }}>
            <Sidebar
                style={{ width: '53vw' }}
                position='right'
                visible={editVisible}
                header={<div className="flex w-full align-items-center justify-content-between px-1 flex-shrink-1">
                    <span className="inline-flex align-items-center gap-1">
                        <span className="font-semibold text-2xl text-primary">{props.row.id === 'mrt-row-create' ? 'Nouveau Cas' : `Editer Cas n° ${props.row.original.id}`}</span>
                    </span>
                    <MRT_EditActionButtons variant="text" table={props.table} row={props.row} sx={
                        {
                            "& button:first-of-type": {
                                color: "var(--primary-color)"
                            },
                            "& button:nth-of-type(2)": {
                                background: "var(--primary-color)"
                            },
                            "& button:first-of-type:hover": {
                                color: "var(--primary-color)"
                            },
                            "& button:nth-of-type(2):hover": {
                                background: "#4F46E5"
                            }
                        }

                    } />
                </div>}
                onHide={() => {
                    //   if(false) { props.row.id === "mrt-row-create" ? props.table.setCreatingRow(null) : props.table.setEditingRow(null);
                    //     window.oncontextmenu = () => true;
                    //     setEditVisible(false);
                    //     props.row.id === "mrt-row-create" ? props.table.options.onCreatingRowCancel?.({ row: props.row, table: props.table }) : props.table.options.onEditingRowCancel?.({ row: props.row, table: props.table });}
                    //
                }
                }
            >
                <div className="w-full  h-full flex relative lg:static ">
                    <div id="app-sidebar-2" className="p-2 w-full  block flex-shrink-0 absolute lg:static left-0 top-0 z-1  surface-border select-none" >
                        <div className="h-full">
                            {/* //content */}
                            <div className="" style={{ height: 'calc(100% - 60px)' }}>
                                <React.Fragment>
                                    {/* <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep }</Typography> */}
                                    {activeStep === 0 && (
                                        <div className="card  h-full overflow-y-auto">
                                            <div className="p-fluid formgrid grid ">
                                                {/* {props.internalEditComponents} */}
                                                {/* <div className="field col-12 md:col-6">
                                                    <label htmlFor="clinic_id">Clinique/Cabinet</label>
                                                    <Dropdown disabled readOnly key="clinic_id" filter name="clinic_id" value={dropdownItemClinic} onChange={(e) => handleClinicChange(e.value)} options={clinics_data?.map(function (val: Clinics) { return { "name": val.name, "code": val.id } })} optionLabel="name" placeholder="Choisir une"></Dropdown>
                                                </div> */}
                                                <div className="field col-6 md:col-6">
                                                    <label htmlFor="laboratory_id">Laboratoire</label>
                                                    <Dropdown filter name="laboratory_id" value={dropdownItemLab} onChange={(e) => handleLabChange(e.value)} options={labs_list?.map(function (val: Laboratories) { return { "name": val.name, "code": val.id } })} optionLabel="name" placeholder="Choisir un"></Dropdown>
                                                </div>
                                                <div className="field col-12 md:col-6">
                                                    <label htmlFor="praticien">Praticien</label>
                                                    <InputText key="praticien" name="praticien" value={dropdownItemPraticien} onChange={(e) => handlePraticienChange(e.target.value)} placeholder="Praticien"></InputText>
                                                </div>
                                                <div className="field col-12 md:col-12">
                                                    <label htmlFor="patient_id">Patient</label>
                                                    <InputText name="patient_id" value={dropdownItemPatient} onChange={(e) => handlePatientChange(e.target.value)} placeholder="Saisir nom & prénom du patient"></InputText>
                                                </div>

                                                <div className="field col-12 md:col-6">
                                                    <label htmlFor="status">Statut</label>
                                                    <Dropdown filter name="status" value={dropdownItemStatus} itemTemplate={statusOptionTemplate} valueTemplate={selectedStatusTemplate} onChange={(e) => handleStatusChange(e.value)} options={["Nouveau", "En cours", "Essai 1","Essai Biscuit", "Livraison PMMA", "Livraison", "Terminé"].map(function (val) { return { "name": val, "code": val } })} optionLabel="name" placeholder="Choisir un"></Dropdown>
                                                </div>
                                                <div className="field col-12 md:col-6">
                                                    <label htmlFor="delivery_request_date">Date livraison</label>
                                                    <Calendar name="delivery_request_date" value={deliveryDate} onChange={(e) => handleDateDeliveryChange(e.value)} />
                                                </div>
                                                <div className="field col-12 md:col-6">
                                                    <label htmlFor="payment_status">Paiement</label>
                                                    <Dropdown filter name="payment_status" value={dropdownItemPaymentStatus} onChange={(e) => handlePaymentStatusChange(e.value)} options={["Réglé", "A régler"].map(function (val) { return { "name": val, "code": val } })} optionLabel="name" placeholder="Choisir un"></Dropdown>
                                                </div>
                                                <div className="field col-12 md:col-6">
                                                    <label htmlFor="payment_price">Prix</label>
                                                    <div className='p-inputgroup'>
                                                        <InputNumber disabled value={casePrice} name="payment_price" placeholder="Saisir le prix" onChange={(e) => handlePaymentPriceChange(e.value)}></InputNumber>
                                                        <span className="p-inputgroup-addon">DA</span>
                                                    </div>
                                                </div>
                                                <div className="field col-12 md:col-12">
                                                    <label htmlFor="case_note">Note</label>
                                                    <InputTextarea rows={10} name='case_note' autoResize className=' w-full'></InputTextarea>

                                                </div>
                                            </div>
                                        </div>
                                    )}
                                    {activeStep === 1 && (
                                        <div className="flex flex-column gap-2  field col-12  w-full  align-content-center">
                                            <OdontoGraph odonto_case={props.row.original} rowToothHover={rowToothHover} data={odontoData} onChange={(data: Object[]) => handleOdontoDataChange(data)}></OdontoGraph>
                                            <DataTable stripedRows emptyMessage={"Aucun enregistrement. Veuiller cliquer sur les dents pour ajouter des actes."} showGridlines ref={dtRef} onRowMouseLeave={(event: DataTableRowMouseEvent) => { console.log(event); setRowToothHover(event.data.tooth_id) }} onRowMouseEnter={(event: DataTableRowMouseEvent) => { console.log(event); setRowToothHover(event.data.tooth_id) }} editMode='cell' scrollable scrollHeight="300px" value={odontoData} responsiveLayout="scroll" className='w-full'>
                                                {/* <Column align={'center'} field="case_id" header="Cas" sortable></Column> */}
                                                <Column field="act" header="Soin" sortable></Column>
                                                <Column align={'center'} field="tooth_id" header="N° Dent" body={""} sortable></Column>
                                                <Column field="created_at" header="Date" body={(data, options) => new Date(data.created_at).toLocaleString('fr')} sortable></Column>
                                                <Column field="price" onCellEditComplete={onCellEditComplete} header="Tarif" editor={(options: ColumnEditorOptions) => <InputNumber value={options.value} onValueChange={(e) => options.editorCallback?.(e.value)}></InputNumber>} body={""} sortable></Column>
                                                <Column align={'center'} field="details.teinte" onCellEditComplete={onCellEditComplete} editor={(options: ColumnEditorOptions) => <Dropdown onChange={(e) => options.editorCallback?.(e.value.code)} value={{ code: options.value, name: options.value }} options={[{ code: 'A1', name: 'A1' }, { code: 'A2', name: 'A2' }]} optionLabel='name' placeholder='Teinte'></Dropdown>} header="Teinte" body={(data) => data.details ? <Tag severity={'info'} style={{ width: "4rem" }} value={data.details.teinte}></Tag> : ''} sortable></Column>
                                                <Column align={'center'} field="details.materiaux" onCellEditComplete={onCellEditComplete} editor={(options: ColumnEditorOptions) => <Dropdown onChange={(e) => options.editorCallback?.(e.value.code)} placeholder='Matériaux' value={{ code: options.value, name: options.value }} optionLabel='name' options={[{ code: 'M1', name: 'M1' }, { code: 'M2', name: 'M2' }]}></Dropdown>} header="Matériaux" body={(data) => data.details ? <Tag style={{ width: "4rem" }} severity={'warning'} value={data.details.materiaux}></Tag> : ''} sortable></Column>
                                                <Column align={'center'} header="Actions" body={actionBodyTemplate} exportable={false} ></Column>

                                                {/* <Column headerStyle={{ width: '4rem' }} body={""}></Column> */}
                                            </DataTable>
                                        </div>
                                    )}

                                    {activeStep === 2 && (
                                        <div className="field col-12 h-full">
                                            <FileUpload
                                                ref={fileUploaderRef}
                                                customUpload
                                                uploadHandler={customUploader}
                                                name="demo[]"
                                                mode='advanced'
                                                chooseLabel='Choisir'
                                                uploadLabel='Transférer'
                                                cancelLabel='Annuler'
                                                onUpload={(event) => { }}
                                                multiple
                                                accept="image/*, application/sla, application/vnd.ms-pki.stl, model/stl, model/x.stl-binary, model/x.stl-ascii"
                                                maxFileSize={5368709120}
                                                className='h-full'
                                                style={{
                                                    height: ' 100% !important'
                                                }}
                                                contentClassName='h-full'

                                            />
                                            {/* <StlViewer
                                                // style={style}
                                                orbitControls
                                                // shadows
                                                url={url}
                                                modelProps={{
                                                    color: 'yellow'
                                                }}
                                            /> */}
                                        </div>
                                    )}
                                </React.Fragment>
                                {/* )} */}
                            </div>
                            {/* //footer */}
                            <div className="sticky bottom-0 mt-auto" style={{ backgroundColor: 'var(--surface-card)' }}>
                                <hr className="mb-3 mx-3 border-top-1 border-none surface-border" />
                                <Stack direction='row' spacing={2} >
                                    <Button
                                        color="inherit"
                                        disabled={activeStep === 0}
                                        onClick={handleBack}
                                        // sx={{ mr: 1 }}
                                        icon='pi pi-arrow-left'
                                    >
                                    </Button>
                                    <Stepper activeStep={activeStep} className='w-full'>
                                        {steps.map((label, index) => {
                                            const stepProps: { completed?: boolean } = {};
                                            const labelProps: {
                                                optional?: React.ReactNode;
                                            } = {};
                                            if (isStepOptional(index)) {
                                                labelProps.optional = (
                                                    <Typography variant="caption">Optional</Typography>
                                                );
                                            }
                                            if (isStepSkipped(index)) {
                                                stepProps.completed = false;
                                            }
                                            return (
                                                <Step key={label}
                                                    {...stepProps}
                                                    sx={{
                                                        '& .MuiStepLabel-root .Mui-completed': {
                                                            color: 'var(--primary-600)', // circle color (COMPLETED)
                                                        },
                                                        '& .MuiStepLabel-label .Mui-completed .MuiStepLabel-alternativeLabel':
                                                        {
                                                            color: 'white', // Just text label (COMPLETED)
                                                        },
                                                        '& .MuiStepLabel-root .Mui-active': {
                                                            color: 'var(--primary-color)', // circle color (ACTIVE)
                                                        },
                                                        // '& .MuiStepLabel-label .Mui-active .MuiStepLabel-alternativeLabel':
                                                        // {
                                                        //     color: 'white', // Just text label (ACTIVE)
                                                        // },
                                                        '& .MuiStepLabel-root .Mui-active .MuiStepIcon-text': {
                                                            fill: 'white', // circle's number (ACTIVE)
                                                        },
                                                        '& .MuiStepLabel-root .MuiStepLabel-labelContainer .Mui-disabled': {
                                                            color: 'var(--surface-200) !important'
                                                        },
                                                        '& .MuiStepLabel-root .MuiStepLabel-labelContainer .Mui-active': {
                                                            color: 'var(--text-color) !important'
                                                        }
                                                    }}>
                                                    <StepLabel {...labelProps}>{label}</StepLabel>
                                                </Step>
                                            );
                                        })}
                                    </Stepper>
                                    <Box sx={{ flex: '1 1 auto' }} />
                                    {isStepOptional(activeStep) && (
                                        <Button color="inherit" onClick={handleSkip}>
                                            Skip
                                        </Button>
                                    )}
                                    <Button onClick={handleNext} icon={activeStep === steps.length - 1 ? 'pi pi-save' : 'pi pi-arrow-right'}></Button>
                                </Stack>
                            </div>
                        </div>
                    </div>
                </div>
            </Sidebar>
        </div >
    )
        ;
};

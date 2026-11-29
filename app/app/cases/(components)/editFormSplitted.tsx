'use client';

import ability from '@/app/ability';
import { CasesComments, Clinics, Laboratories } from '@/types/schema';
import { uploadToGooglDrive } from '@/utils/gdrive/uploader_oauth';
import { createClient } from '@/utils/supabase/client';
import { ChatContainer, Message, MessageInput, MessageList } from '@chatscope/chat-ui-kit-react';
import { faEllipsisVertical } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Stack } from '@mui/material';
import { AuthSession } from '@supabase/supabase-js';
import { MRT_EditActionButtons, MRT_RowData, MRT_TableInstance, type MRT_Row } from 'material-react-table';
import Image from 'next/image';
import { Button } from 'primereact/button';
import { Calendar } from 'primereact/calendar';
import { Column, ColumnEditorOptions, ColumnEvent } from 'primereact/column';
import { confirmPopup } from 'primereact/confirmpopup';
import { DataTable, DataTableRowMouseEvent } from 'primereact/datatable';
import { Dropdown, DropdownProps } from 'primereact/dropdown';
import { FileUpload, FileUploadHandlerEvent } from 'primereact/fileupload';
import { InputNumber } from 'primereact/inputnumber';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { ProgressSpinner } from 'primereact/progressspinner';
import { Sidebar } from 'primereact/sidebar';
import { SpeedDial } from 'primereact/speeddial';
import { Splitter, SplitterPanel } from 'primereact/splitter';
import { TabPanel, TabView } from 'primereact/tabview';
import { Tag } from 'primereact/tag';
import { Toast } from 'primereact/toast';
import React, { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useReactToPrint } from "react-to-print";
import useSWR from 'swr';
import CaseMediaUploader from './CaseMediaUploader';
import OdontoGraph from './OdontoGraph';

type FileUploadFile = File & { objectURL: string };
interface DropdownItem {
    name: string;
    code: string | number;
}
export default function CaseEditFormSplitted<T>(props: {
    internalEditComponents: ReactNode[]; row: MRT_Row<T extends MRT_RowData ? any : any>; table: MRT_TableInstance<T extends MRT_RowData ? any : any>;
}) {

    const componentToPrintRef = useRef<any>(null);
    const toast = useRef<any>(null);

    const supabase = createClient();
    const fileUploaderRef = useRef<FileUpload>(null)
    const dtRef = useRef<DataTable<any>>()
    const steps = ['Détails', 'Odontogramme', 'Commentaires', 'Médias'];
    const [existingFiles, setExistingFiles] = useState<FileUploadFile[] | null>(null);
    const [filesUploadProgress, setFilesUploadProgress] = useState(0);
    const [supaSession, setSupaSession] = useState<AuthSession | null>(null);

    const { data: acts_data, error: acts_error, isLoading: acts_isLoading } = useSWR('/test00/acts', async () => {
        const { data, error } = await supabase.from("acts").select(`*`);
        // eslint-disable-next-line no-console
        console.log("acts-------------", data);
        if (!error)
            return data
        else return []
    });
    const { data: clinics_data, error: clinics_error, isLoading: clinics_isLoading } = useSWR('/test0/clinics', async () => {
        const { data, error } = await supabase.from("clinics").select(`*`)
        // eslint-disable-next-line no-console
        console.log("clinics", data);
        if (!error)
            return data
        else return []
    });
    const { data: labs_data, error: labs_error, isLoading: labs_isLoading } = useSWR('/test0/labs', async () => {
        const { data, error } = await supabase.from("laboratories").select(`*`)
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
            user_info:user(*)
            `
        )
        // eslint-disable-next-line no-console
        console.log("cases_comments_edit_screen", data);
        if (!error)
            return data
        else return []

    });

    const clinics_list: readonly Clinics[] | undefined = useMemo(
        () => clinics_data,
        [clinics_data]
    );
    const labs_list: readonly Laboratories[] | undefined = useMemo(
        () => labs_data,
        [labs_data]
    );
    const { data: configs_data, error: configs_error, isLoading: configs_isLoading } = useSWR('/test0/configs', async () => {
        const { data, error } = await supabase.from("configs").select(`*`)
        // eslint-disable-next-line no-console
        console.log("configs", data);
        if (!error)
            return data
        else return []
    });
    const [editVisible, setEditVisible] = useState(true);
    const [dropdownItemPaymentStatus, setDropdownItemPaymentStatus] = useState<DropdownItem | null>(props.row.id !== "mrt-row-create" ? { "name": props.row.original.payment_status, "code": props.row.original.payment_status } : { "name": 'A régler', "code": 'A régler' });
    const [casePrice, setCasePrice] = useState<number | null>(props.row.id !== "mrt-row-create" ? props.row.original.payment_price : 0);
    const [caseNote, setCaseNote] = useState<string | null>(props.row.id !== "mrt-row-create" ? props.row.original.note : null);

    const [dropdownItemStatus, setDropdownItemStatus] = useState<DropdownItem | null>({ "name": props.row.original.status || 'Nouveau', "code": props.row.original.status || 'Nouveau' });
    const [dropdownItemClinic, setDropdownItemClinic] = useState<DropdownItem | null>(props.row.id !== "mrt-row-create" ? { "name": props.row.original.clinic.name, "code": props.row.original.clinic_id } : null);
    // const [dropdownItemClinic, setDropdownItemClinic] = useState<DropdownItem | null>({ "name": clinics_list?.filter((val) => val.id === props.row.original.clinic_id)[0]?.name || '', "code": props.row.original.clinic_id });
    const [dropdownItemLab, setDropdownItemLab] = useState<DropdownItem | null>(props.row.id === "mrt-row-create" ? null : { "name": props.row.original.laboratory.name || '', "code": props.row.original.laboratory_id });
    // const [dropdownItemPatient, setDropdownItemPatient] = useState<DropdownItem | null>(props.row.id === "mrt-row-create" ? null : { "name": `${props.row.original.patient.first_name} ${props.row.original.patient.last_name}`, "code": props.row.original.patient_id });
    const [dropdownItemPraticien, setDropdownItemPraticien] = useState<string | undefined>(props.row.id === "mrt-row-create" ? undefined : props.row.original.praticien);
    const [dropdownItemPatient, setDropdownItemPatient] = useState(props.row.id === "mrt-row-create" ? undefined : `${props.row.original.first_name_patient} ${props.row.original.last_name_patient}`);
    const [deliveryDate, setDeliveryDate] = useState<Date | null | undefined>(props.row.id === "mrt-row-create" ? new Date() : new Date(props.row.original.delivery_request_date));
    const [odontoData, setOdontoData] = useState(props.row.id === "mrt-row-create" ? [] : props.row.original.odonto);
    const [caseComments, setCaseComments] = useState(cases_comments_data?.filter((comment) => comment.case_id === props.row.original.id))
    const [rowToothHover, setRowToothHover] = useState<number>(0);
    const [caseDriveFolder, setCaseDriveFolder] = useState<string>(props.row.original.gdrive_folder_id);


    const handleClinicChange = (val: DropdownItem | null) => {
        console.log('handleClinicChange', val)
        setDropdownItemClinic(val)
        props.row._valuesCache = { ...props.row._valuesCache, ...{ 'clinic_id': val?.code } }
    }
    const handlePatientChange = (val: string | undefined) => {
        console.log('handlePatientChange', val)
        setDropdownItemPatient(val)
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
        props.row._valuesCache = { ...props.row._valuesCache, ...{ 'status': val?.name } }
    }
    const handlePaymentStatusChange = (val: DropdownItem | null) => {
        console.log('handlePaymentStatusChange', val)
        setDropdownItemPaymentStatus(val)
        props.row._valuesCache = { ...props.row._valuesCache, ...{ 'payment_status': val?.name } }
    }
    const handlePaymentPriceChange = (val: number | null) => {
        console.log('handlePaymentPriceChange', val)
        setCasePrice(val)
        props.row._valuesCache = { ...props.row._valuesCache, ...{ 'payment_price': val } }
    }
    const handleCaseNoteChange = (val: string | null) => {
        console.log('handleCaseNoteChange', val)
        setCaseNote(val)
        props.row._valuesCache = { ...props.row._valuesCache, ...{ 'note': val } }
    }
    const handleOdontoDataChange = (val: Object[]) => {
        //TODO
        // console.log('handleOdontoDataChange', val)
        setOdontoData(val)

        let payment_price = 0;
        for (let idx = 0; idx < val.length; idx++) {
            payment_price += val[idx]?.price
        }
        console.log('handleOdontoDataChange', payment_price)
        setCasePrice(payment_price)
        props.row._valuesCache = { ...props.row._valuesCache, ...{ 'payment_price': payment_price } }
    }

    ///////////////////////////////////////////////////////////////////
    const customToPrint = (printWindow) => {
        const printContent = printWindow.contentDocument || printWindow.contentWindow?.document;
        const printedScrollContainer = printContent.querySelector('.p-datatable-wrapper');

        const originScrollContainer = document.querySelector('.p-datatable-wrapper');

        // Set the scroll position of the printed container to match the origin container
        printedScrollContainer.scrollTop = originScrollContainer.scrollTop;

        // You can also set the `overflow` and `height` properties of the printed container to show all content.
        // printedScrollContainer.style.overflow = "visible";
        // printedScrollContainer.style.height = "fit-content";

        printWindow.contentWindow.print();
    }
    const handlePrint = useReactToPrint({
        documentTitle: `prothesus_cas_n${props.row.original.id}`,
        print: customToPrint,
    });
    const reactToPrintContent = () => {
        return componentToPrintRef.current;
    };
    ///////////////////////////////////////////////////////////////////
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
    useEffect(() => {
        setDropdownItemClinic({ "name": supaSession?.user.app_metadata.clinic_name, "code": supaSession?.user.app_metadata.clinic })
        handleClinicChange({ "name": supaSession?.user.app_metadata.clinic_name, "code": supaSession?.user.app_metadata.clinic })
        setDropdownItemLab({ "name": props.row.original.laboratory.name, "code": props.row.original.laboratory_id })
        handleLabChange({ "name": props.row.original.laboratory.name, "code": props.row.original.laboratory_id })
    }, [supaSession]);
    useEffect(() => {
        props.row._valuesCache = { ...props.row._valuesCache, 'odonto': odontoData }
    }, [odontoData]);
    useEffect(() => {
        setCaseComments(cases_comments_data?.filter((comment) => comment.case_id === props.row.original.id))
    }, [cases_comments_data]);
    useEffect(() => {
        console.log("useEffect", props.row.original.status);
        if ((props.row.original.status === "Nouveau" || props.row.original.status === "En cours") && supaSession?.user.app_metadata.role.includes('prothesiste')) setDropdownItemStatus({ name: "En cours", code: "En cours" })
    }, []);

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
            const { data: case_data, error: case_error } = await supabase.from('cases').update(
                supaSession?.user.app_metadata.role === 'super-prothesiste' ? {
                    PopupProth: 1
                } : { PopupPrat: 1 }).match({ 'id': props.row.original.id })
        }
        if (error) {
            console.log("Chat", error)
        }
    }
    const customUploader = async (event: FileUploadHandlerEvent) => {
        console.log("#{###########customUploader###################", event)
        // const folder = await createDriveFolder(`${props.row.original.id}`);
        // console.log(folder,props.row.original.gdrive_folder_id)
        event.files.forEach(async (file: File, idx) => {
            const formData = new FormData()
            formData.append("file", file as File);
            formData.append("folder_id", "1Fb00rXyF9USNmJMjhQjx-tkNxsRoB7zR");
            const result = await uploadToGooglDrive(formData)
            console.log(fileUploaderRef.current)
            fileUploaderRef.current?.setUploadedFiles([...fileUploaderRef.current?.getUploadedFiles(), file])
            fileUploaderRef.current?.setFiles([...fileUploaderRef.current?.getFiles().splice(fileUploaderRef.current?.getFiles().indexOf(file))])
            console.log(result)
        })
    };
    const confirmDeleteAct = (act: any, event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
        confirmPopup({
            target: event.currentTarget,
            message: 'Voulez vous supprimer l\'enregistrement ?',
            acceptLabel: 'OUI',
            rejectLabel: 'Non',
            closeOnEscape: true,
            dismissable: true,
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                if (supaSession?.user.id === act.created_by) {
                    let _acts = odontoData.filter((act_: any) => act !== act_);
                    console.log(_acts)
                    setOdontoData(_acts);
                    handleOdontoDataChange(_acts)
                    let payment_price = 0;
                    _acts.forEach((act: any) => {
                        payment_price += act.price
                    });
                    console.log('confirmDeleteAct', payment_price)
                    setCasePrice(payment_price)
                }
                else {
                    toast.current.show({ severity: 'error', summary: 'Suppression', detail: 'Vous ne pouvez pas supprimer', life: 3000 });
                }
            },
            reject: () => { }
        });

    };
    const actionBodyTemplate = (rowData: any) => {
        return (
            <Stack direction={'column'} spacing={1} alignContent={'center'} alignItems={'center'}>
                <Button icon="pi pi-trash" rounded outlined severity="danger" onClick={(e) => confirmDeleteAct(rowData, e)} />
                <small> Ajouté par {rowData.created_by ? rowData.created_by === supaSession?.user.id ? supaSession?.user.app_metadata.role : supaSession?.user.app_metadata.role === 'dentiste' ? 'prothésiste' : 'dentiste' : ''}</small>
            </Stack>
        );
    };
    const onCellEditComplete = (e: ColumnEvent) => {
        console.log(e)
        let { rowData, newValue, field, originalEvent: event } = e;
        if (field === "price")
            rowData[field] = newValue
        if (field == "details.teinte")
            if (rowData[field.split('.')[0]!])

                rowData[field.split('.')[0]!].teinte = newValue
            else rowData[field.split('.')[0]!] = { teinte: newValue, materiaux: '' }

        if (field == "details.materiaux") {
            // TODO IMPORTANT handle material  change based on lab => price change
            if (rowData[field.split('.')[0]!]) {
                rowData[field.split('.')[0]!].materiaux = newValue
            }
            else {
                rowData[field.split('.')[0]!] =
                {
                    materiaux: newValue,
                    teinte: ''
                }
            }
        }
        //TODO IMPORTANT UPDATE PRICE WHEN MATERIAL CHANGES
        console.log(rowData)
        handleOdontoDataChange(odontoData)
    }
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
    ///////////////////////////////////////////
    if (labs_isLoading && clinics_isLoading) return (<ProgressSpinner style={{ width: '50px', height: '50px' }} strokeWidth="8" fill="var(--surface-ground)" animationDuration=".5s" />)
    if (labs_error) return (<div>{labs_error.message}</div>)
    return (
        <div className='flex justify-content-center ' style={{ zIndex: '1302 !important' }}>
            <Sidebar
                style={{ width: '100vw' }}
                position='right'
                visible={editVisible}
                header={<div className="flex w-full align-items-center justify-content-between px-1 flex-shrink-1">
                    <span className="inline-flex align-items-center gap-1">
                        <span className="font-semibold text-2xl text-primary">{props.row.id === 'mrt-row-create' ? 'Nouveau Cas' : `Editer Cas n° ${props.row.original.id}`}</span>
                    </span>
                    <Stack direction={'row'} spacing={7} alignItems={'center'}>
                        <SpeedDial showIcon={(options) => <FontAwesomeIcon icon={faEllipsisVertical} />}
                            buttonStyle={{ height: '3rem', width: '3rem' }} model={[
                                {
                                    label: 'Imprimer',
                                    icon: 'pi pi-print',
                                    command: () => handlePrint(reactToPrintContent)
                                }
                            ]
                            } direction="right" />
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
                    </Stack>
                </div>}
                onHide={() => {
                    props.row.id === "mrt-row-create" ? props.table.setCreatingRow(null) : props.table.setEditingRow(null);
                    window.oncontextmenu = () => true;
                    setEditVisible(false);
                    props.row.id === "mrt-row-create" ? props.table.options.onCreatingRowCancel?.({ row: props.row, table: props.table }) : props.table.options.onEditingRowCancel?.({ row: props.row, table: props.table });
                }}
            >
                <div className="w-full  h-full flex relative lg:static " >
                    <Toast ref={toast} position="bottom-center" />
                    <div id="app-sidebar-2" className="pt-3 w-full  block flex-shrink-0 absolute lg:static  surface-border select-none" >
                        <div className="h-full">
                            <Splitter className='h-full'>
                                <SplitterPanel minSize={0} className="flex align-items-center justify-content-center overflow-y-scroll overflow-x-hidden">
                                    {/* <BlockUI blocked={ability.cannot('update', 'case_form')} > */}
                                    <div className="p-fluid formgrid grid p-3 h-full">
                                        {/* {props.internalEditComponents} */}
                                        {/* <div className="field col-12 md:col-12">
                                            <label htmlFor="clinic_id">Clinique/Cabinet</label>
                                            <Dropdown readOnly disabled key="clinic_id" filter name="clinic_id" value={dropdownItemClinic} onChange={(e) => handleClinicChange(e.value)} options={clinics_data?.map(function (val: Clinics) { return { "name": val.name, "code": val.id } })} optionLabel="name" placeholder="Choisir une"></Dropdown>
                                            </div> */}
                                        <fieldset disabled={ability.cannot('update', 'case_form')}
                                            style={{
                                                display: 'contents',
                                                border: 'unset',
                                                paddingBlock: 'unset',
                                                paddingInline: 'unset',
                                                marginInline: 'unset',
                                                minInlineSize: 'unset',
                                            }}
                                        >
                                            <div className="field col-12 md:col-12">
                                                <label htmlFor="praticien">Praticien</label>
                                                <InputText key="praticien" name="praticien" value={dropdownItemPraticien} onChange={(e) => handlePraticienChange(e.target.value)} placeholder="Praticien"></InputText>
                                            </div>
                                            <div className="field col-12 md:col-12">
                                                <label htmlFor="laboratory_id">Laboratoire</label>
                                                <Dropdown disabled={ability.cannot('update', 'case_form')} filter name="laboratory_id" value={dropdownItemLab} onChange={(e) => handleLabChange(e.value)} options={labs_list?.map(function (val: Laboratories) { return { "name": val.name, "code": val.id } })} optionLabel="name" placeholder="Choisir un"></Dropdown>
                                            </div>
                                            <div className="field col-12 md:col-12">
                                                <label htmlFor="patient_id">Patient</label>
                                                <InputText name="patient_id" value={dropdownItemPatient} onChange={(e) => handlePatientChange(e.target.value)} placeholder="Saisir nom & prénom du patient"></InputText>
                                            </div>
                                            <div className="field col-12 md:col-6">
                                                <label htmlFor="status">Statut</label>
                                                <Dropdown disabled={ability.cannot('update', 'cases_status')} valueTemplate={selectedStatusTemplate} itemTemplate={statusOptionTemplate} filter name="status" value={dropdownItemStatus} onChange={(e) => handleStatusChange(e.value)} options={["Nouveau", "En cours", "Essai 1","Essai Biscuit","Livraison PMMA", "Livraison", "Terminé"].map(function (val) { return { "name": val, "code": val } })} optionLabel="name" placeholder="Choisir un"></Dropdown>
                                            </div>
                                            <div className="field col-12 md:col-6">
                                                <label htmlFor="delivery_request_date">Date livraison</label>
                                                <Calendar name="delivery_request_date" value={deliveryDate} onChange={(e) => handleDateDeliveryChange(e.value)} />
                                            </div>
                                            <div className="field col-12 md:col-6">
                                                <label htmlFor="payment_status">Paiement</label>
                                                <Dropdown disabled={ability.cannot('update', 'case_form')} filter name="payment_status" value={dropdownItemPaymentStatus} onChange={(e) => handlePaymentStatusChange(e.value)} options={["Réglé", "A régler"].map(function (val) { return { "name": val, "code": val } })} optionLabel="name" placeholder="Choisir un"></Dropdown>
                                            </div>
                                            <div className="field col-12 md:col-6">
                                                <label htmlFor="payment_price">Prix</label>
                                                <div className='p-inputgroup'>
                                                    <InputNumber readOnly value={casePrice} name="payment_price" placeholder="Saisir le prix" onChange={(e) => handlePaymentPriceChange(e.value)}></InputNumber>
                                                    <span className="p-inputgroup-addon">DA</span>
                                                </div>
                                            </div>
                                            <div className="field col-12 md:col-12">
                                                <label htmlFor="case_note">Note</label>
                                                <InputTextarea rows={8} value={caseNote} variant="filled" onChange={(e) => { handleCaseNoteChange(e.target.value) }} name='case_note' className=' w-full'></InputTextarea>
                                            </div>
                                        </fieldset>
                                    </div>
                                    {/* </BlockUI> */}
                                </SplitterPanel>
                                <SplitterPanel className="flex align-items-center justify-content-center">
                                    <div id="print-div" ref={componentToPrintRef} className="flex flex-column gap-2  field col-12 h-full  w-full  align-content-center">
                                        <Stack id="print-header" style={{ display: 'none' }} spacing={6} direction={'row'} alignContent={'center'} alignItems={'center'}>
                                            <Image src="/layout/images/tooth.png" height={20} width={20} alt={'printing-logo'} />
                                            <span>Prothesus</span>
                                            <span>Cas N° {props.row.original.id}</span>
                                            <span><i className='pi pi-building'></i> {props.row.original.clinic.name}/{props.row.original.praticien}</span>
                                            <span><b>{props.row.original.last_name_patient} {props.row.original.first_name_patient}</b></span>
                                            <span>{props.row.original.laboratory.name}</span>
                                            <span>créé le {props.row.original.created_at}</span>
                                        </Stack>
                                        <OdontoGraph rowToothHover={rowToothHover} data={odontoData} odonto_case={props.row.original} onChange={(data: Object[]) => handleOdontoDataChange(data)}></OdontoGraph>
                                        <DataTable rowHover resizableColumns stripedRows emptyMessage={"Aucun enregistrement. Veuiller cliquer sur les dents pour ajouter des actes."} showGridlines ref={dtRef} onRowMouseLeave={(event: DataTableRowMouseEvent) => { console.log(event); setRowToothHover(event.data.tooth_id) }} onRowMouseEnter={(event: DataTableRowMouseEvent) => { console.log(event); setRowToothHover(event.data.tooth_id) }} editMode='cell' scrollable scrollHeight="300px" value={odontoData} responsiveLayout="scroll" className='w-full'>
                                            {/* <Column align={'center'} field="case_id" header="Cas" sortable></Column> */}
                                            <Column field="act" header={`Soin (${odontoData.length})`} sortable></Column>
                                            <Column align={'center'} field="tooth_id" header="N° Dent" body={""} sortable></Column>
                                            <Column field="created_at" header="Date" body={(data, options) => new Date(data.created_at).toLocaleString('fr')} sortable></Column>
                                            {ability.can('read', 'cases_price') && <Column field="price" onCellEditComplete={onCellEditComplete} header="Tarif" editor={ability.can('update', 'case_acts_prices') ? (options: ColumnEditorOptions) => <InputNumber value={options.value} onValueChange={(e) => options.editorCallback(e.value)}></InputNumber> : undefined} body={""} sortable></Column>}
                                            <Column align={'center'} field="details.teinte" onCellEditComplete={onCellEditComplete} editor={ability.can('update', 'case_acts_tints_materials') ? (options: ColumnEditorOptions) => <Dropdown onChange={(e) => options.editorCallback(e.value.code)} value={{ code: options.value, name: options.value }} options={configs_data?.find((cfg) => cfg.name === "tints")?.config.map((tint) => { return { code: tint.code, name: tint.code } })} optionLabel='name' placeholder='Teinte'></Dropdown> : undefined} header="Teinte" body={(data) => data.details ? <Tag severity={'info'} style={{ width: "6rem" }} value={data.details.teinte}></Tag> : ''} sortable></Column>
                                            <Column align={'center'} field="details.materiaux" onCellEditComplete={onCellEditComplete} editor={ability.can('update', 'case_acts_tints_materials') ? (options: ColumnEditorOptions) => <Dropdown onChange={(e) => options.editorCallback(e.value.code)} placeholder='Matériaux' value={{ code: options.value, name: options.value }} optionLabel='name' options={configs_data?.find((cfg) => cfg.name === "materials")?.config.map((material) => { return { code: material, name: material } })}></Dropdown> : undefined} header="Matériaux" body={(data) => data.details ? <Tag severity={'warning'} value={data.details.materiaux}></Tag> : ''} sortable></Column>
                                            {/* <Can I='update' a='case_form'> */}
                                            <Column align={'center'} header="Actions" body={actionBodyTemplate} exportable={false} style={{ minWidth: '12rem' }}></Column>
                                            {/* </Can> */}
                                            {/* <Column headerStyle={{ width: '4rem' }} body={""}></Column> */}
                                        </DataTable>
                                    </div>
                                </SplitterPanel>
                                <SplitterPanel minSize={0} className="flex flex-column align-items-center justify-content-center">
                                    <TabView className='h-full w-full' panelContainerClassName='p-0 w-full ' panelContainerStyle={{ padding: '0 !important' }}>
                                        <TabPanel header="Echanges" leftIcon='pi pi-comments mr-2' >
                                            <ChatContainer className='w-full border-round' style={{
                                                height: 'calc(100vh - 135px)'
                                            }} >
                                                {caseComments && <MessageList >
                                                    {/* typingIndicator={<TypingIndicator content="Zoe is typing" />} */}
                                                    {caseComments?.map((message: CasesComments, index: number) => <Message
                                                        model={{
                                                            direction: message.user_info?.clinic_id !== null ? 'incoming' : 'outgoing',
                                                            message: message.comment!,
                                                            position: 'last',
                                                            sender: `${message.user_info?.last_name || props.row.original.praticien} ${message.user_info?.first_name || ''}`,
                                                            sentTime: message.created_at
                                                        }}
                                                    >
                                                        {/* <Message.Header sender="Emily" sentTime="just now" /> */}
                                                        {/* <Avatar
                                                        name={message.user}
                                                        src="/images/user.png"
                                                    /> */}
                                                        <Message.Footer sender={`${message.user_info?.last_name || props.row.original.praticien} ${message.user_info?.first_name || ''}`} sentTime={new Date(message.created_at).toLocaleString('fr')} />
                                                    </Message>
                                                    )}
                                                </MessageList>}
                                                {caseComments &&
                                                    <MessageInput
                                                        onChange={(innerHtml: string, textContent: string, innerText: string, nodes: NodeList) => console.log(innerHtml, innerText, textContent)}
                                                        placeholder="Taper un message ici" attachButton={false} sendButton={false} onSend={(innerHtml: string, textContent: string, innerText: string, nodes: NodeList) => onSend(innerHtml, textContent, innerText, nodes)} />
                                                }
                                            </ChatContainer>
                                        </TabPanel>
                                        <TabPanel header={`Médias`} leftIcon='pi pi-images mr-2' contentClassName='h-full'>
                                            {/* <FileUpload
                                                ref={fileUploaderRef}
                                                customUpload
                                                onSelect={(event: FileUploadSelectEvent) => console.log(event)}
                                                uploadHandler={customUploader}
                                                name="files[]"
                                                mode='advanced'
                                                // chooseLabel=undefined
                                                uploadLabel=''
                                                cancelLabel=''
                                                onUpload={(event) => { console.log("upload completed...", event) }}
                                                multiple
                                                accept="image/*, application/sla, application/vnd.ms-pki.stl, model/stl, model/x.stl-binary, model/x.stl-ascii"
                                                maxFileSize={5368709120}
                                                className='w-full h-full'
                                                contentStyle={{ flex: "flex: 1 1 auto" }}
                                                contentClassName='w-full h-full'
                                            /> */}
                                            <CaseMediaUploader existingFiles={props.row.original.files} caseId={props.row.original.id} caseFolderId={props.row.original.gdrive_folder_id} filesUploadProgressSetter={setFilesUploadProgress}></CaseMediaUploader>
                                        </TabPanel>
                                    </TabView>
                                </SplitterPanel>
                            </Splitter>
                        </div>
                    </div>
                </div>
            </Sidebar>
        </div >
    );
};
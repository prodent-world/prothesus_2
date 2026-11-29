'use client';

import { useMemo, useState, type ReactNode } from 'react';
import { $EtatEnum, $MissionSerializerRead, $Type9f2Enum } from '@/src/client/schemas.gen';
import { Box, DialogActions, DialogContent, Typography } from '@mui/material';
import { table } from 'console';
import { MRT_EditActionButtons, MRT_TableInstance, type MRT_Row } from 'material-react-table';
import { Sidebar } from 'primereact/sidebar';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { Dropdown } from 'primereact/dropdown';
import { PickList } from 'primereact/picklist';
import { ArbitratedTheme, MissionSerializerRead, Plan, Theme, User } from '@/client2/src/sdk/schemas';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import { Calendar } from 'primereact/calendar';
import React from 'react';
import { Button } from 'primereact/button';
import { ProgressSpinner } from 'primereact/progressspinner';
import { useApiArbitratedthemeList, useApiPlanList, useApiUsersList } from '@/client2/src/sdk/api/api/api';
import { Cases, Clinics, Laboratories, Patients } from '@/types/schema';
import { createClient } from '@/utils/supabase/client';
import useSWR from 'swr';
interface DropdownItem {
    name: string;
    code: string | number;
}
const CaseEditForm = (props: {
    internalEditComponents: ReactNode[]; row: MRT_Row<Cases>; table: MRT_TableInstance<Cases>;
}) => {
    console.log(props.row)
    const supabase = createClient();
    const steps = ['Patient', 'Cas', 'Détails'];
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
    const { data: cases_comments_data, error: cases_comments_error, isLoading: cases_comments_isLoading } = useSWR('/test0/case_comments', async () => {
        const { data, error } = await supabase.from("cases_comments").select(
            `
           *
            `
        )
        // eslint-disable-next-line no-console
        console.log("cases_comments", data);
        if (!error)
            return data
        else return []

    });
    const { data: patients_data, error: patients_error, isLoading: patients_isLoading } = useSWR('/test0/patients', async () => {
        const { data, error } = await supabase.from("patients").select(
            `
           *
            `
        )
        // eslint-disable-next-line no-console
        console.log("patients", data);
        if (!error)
            return data
        else return []

    });
    const clinics_list: readonly Clinics[] | undefined = useMemo(
        () => clinics_data,
        [clinics_data]
    );
    const patients_list: readonly Patients[] = useMemo(
        () => patients_data,
        [patients_data]
    );
    const labs_list: readonly Laboratories[] = useMemo(
        () => labs_data,
        [labs_data]
    );
    // const mission_theme: ArbitratedTheme | undefined = useMemo(() => props.row.id === "mrt-row-create" ? null : themes?.data.results.filter((theme) => theme.id === props.row.original.theme.id)[0], []);

    // const [picklistSourceValueTeam, setPicklistSourceValueTeam] = useState(users_list);
    // const [picklistTargetValueTeam, setPicklistTargetValueTeam] = useState(users_list_target_team);
    // const [picklistSourceValueAssistants, setPicklistSourceValueAssistants] = useState(users_list);
    // const [picklistTargetValueAssistants, setPicklistTargetValueAssistants] = useState(users_list_target_assistants);
    const [editVisible, setEditVisible] = useState(true);
    const [dropdownItemPayment, setDropdownItemPayment] = useState<DropdownItem | null>({ "name": props.row.original.payment || 'A régler', "code": props.row.original.payment || 'A régler' });
    const [dropdownItemStatus, setDropdownItemStatus] = useState<DropdownItem | null>({ "name": props.row.original.status || 'Nouveau', "code": props.row.original.status || 'Nouveau' });
    const [dropdownItemClinic, setDropdownItemClinic] = useState<DropdownItem | null>({ "name": clinics_list?.filter((val) => val.id === props.row.original.clinic_id)[0]?.name || '', "code": props.row.original.clinic_id });
    const [dropdownItemLab, setDropdownItemLab] = useState<DropdownItem | null>({ "name": labs_list?.filter((val) => val.id === props.row.original.laboratory_id)[0]?.name || '', "code": props.row.original.laboratory_id });
    const [dropdownItemPatient, setDropdownItemPatient] = useState<DropdownItem | null>({ "name": `${patients_list?.filter((val) => val.id === props.row.original.patient_id)[0]?.first_name} ${patients_list?.filter((val) => val.id === props.row.original.patient_id)[0]?.last_name}` || '', "code": props.row.original.patient_id });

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

    if (labs_isLoading && clinics_isLoading && patients_isLoading) return (<ProgressSpinner style={{ width: '50px', height: '50px' }} strokeWidth="8" fill="var(--surface-ground)" animationDuration=".5s" />)
    if (labs_error) return (<div>{labs_error.message}</div>)
    return <><div style={{ zIndex: '1302 !important' }}>
        <Sidebar position='right' header={
            <div className='flex flex-row w-full flex-wrap justify-content-between'>
                {/* <span className='align-content-center '>Editer {data_.data_type.name} {row.original.code}</span> */}
                <DialogActions>
                    <MRT_EditActionButtons variant="text" table={props.table} row={props.row} />
                </DialogActions>
            </div>} visible={editVisible} onHide={() => { props.table.setEditingRow(null); setEditVisible(false) }} className="w-full md:w-9 lg:w-8">
            <DialogContent
                sx={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}
            >
                <div className="col-12">
                    <Stepper activeStep={activeStep} sx={{ paddingBottom: "2.5rem" }}>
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
                                            color: 'secondary.dark', // circle color (COMPLETED)
                                        },
                                        '& .MuiStepLabel-label.Mui-completed.MuiStepLabel-alternativeLabel':
                                        {
                                            color: 'white', // Just text label (COMPLETED)
                                        },
                                        '& .MuiStepLabel-root .Mui-active': {
                                            color: 'var(--primary-color)', // circle color (ACTIVE)
                                        },
                                        '& .MuiStepLabel-label.Mui-active.MuiStepLabel-alternativeLabel':
                                        {
                                            color: 'white', // Just text label (ACTIVE)
                                        },
                                        '& .MuiStepLabel-root .Mui-active .MuiStepIcon-text': {
                                            fill: 'white', // circle's number (ACTIVE)
                                        },
                                    }}
                                >
                                    <StepLabel {...labelProps}>{label}</StepLabel>
                                </Step>
                            );
                        })}
                    </Stepper>
                    {activeStep === steps.length ? (
                        <React.Fragment>
                            <Typography sx={{ mt: 2, mb: 1 }}>
                                All steps completed - you&apos;re finished
                            </Typography>
                            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
                                <Box sx={{ flex: '1 1 auto' }} />
                                <Button onClick={handleReset}>Reset</Button>
                            </Box>
                        </React.Fragment>
                    ) : (
                        <React.Fragment>
                            {/* <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep }</Typography> */}
                            {activeStep === 0 && (
                                <div className="card">
                                    <div className="p-fluid formgrid grid">
                                        <div className="field col-12 md:col-6">
                                            <label htmlFor="clinic">Clinique</label>
                                            <Dropdown filter id="clinic" defaultValue={props.row.original.clinic_id} value={dropdownItemClinic} onChange={(e) => setDropdownItemClinic(e.value)} options={clinics_data?.map(function (val: Clinics) { return { "name": val.name, "code": val.id } })} optionLabel="name" placeholder="Choisir un"></Dropdown>
                                        </div>
                                        <div className="field col-12 md:col-6">
                                            <label htmlFor="laboratory">Laboratoire</label>
                                            <Dropdown filter id="laboratory" value={dropdownItemLab} onChange={(e) => setDropdownItemLab(e.value)} options={labs_list?.map(function (val: Laboratories) { return { "name": val.name, "code": val.id } })} optionLabel="name" placeholder="Choisir un"></Dropdown>
                                        </div>
                                        <div className="field col-12 md:col-6">
                                            <label htmlFor="patient">Patient</label>
                                            <Dropdown filter id="patient" value={dropdownItemPatient} onChange={(e) => setDropdownItemPatient(e.value)} options={patients_list?.map(function (val: Patients) { return { "name": `${val.first_name} ${val.last_name}`, "code": val.id } })} optionLabel="name" placeholder="Choisir un"></Dropdown>
                                        </div>
                                        {/*
                                        <div className="field col-12 md:col-4">
                                            <label htmlFor="code">Code</label>
                                            <InputText id="code" type="text" defaultValue={props.row.original.code} />
                                        </div>
                                        <div className="field col-12 md:col-4">
                                            <label htmlFor="document">Lettre</label>
                                            <InputText id="document" type="file" />
                                        </div>
                                        */}
                                        {/*
                                        <div className="field col-12 md:col-6">
                                            <label htmlFor="start_date">Date Début</label>
                                            <Calendar id="start_date" value={new Date(props.row.original.start_date)} />
                                        </div>
                                        <div className="field col-12 md:col-6">
                                            <label htmlFor="end_date">Date Fin</label>
                                            <Calendar id="end_date" value={new Date(props.row.original.end_date)} />
                                        </div>
                                        */}
                                    </div>
                                </div>
                            )}
                            {activeStep === 1 && (
                                <div className="card">
                                    <div className="p-fluid formgrid grid">

                                        <div className="field col-12 md:col-6">
                                            <label htmlFor="etat">Statut</label>
                                            <Dropdown filter id="status" value={dropdownItemStatus} onChange={(e) => setDropdownItemStatus(e.value)} options={["Nouveau", "En cours", "Terminé"].map(function (val) { return { "name": val, "code": val } })} optionLabel="name" placeholder="Choisir un"></Dropdown>
                                        </div>
                                        <div className="field col-12 md:col-6">
                                            <label htmlFor="type">Payment</label>
                                            <Dropdown filter id="payment" value={dropdownItemPayment} onChange={(e) => setDropdownItemPayment(e.value)} options={["Réglé", "A régler"].map(function (val) { return { "name": val, "code": val } })} optionLabel="name" placeholder="Choisir un"></Dropdown>
                                        </div>
                                    </div>
                                </div>
                            )}
                            {activeStep === 2 && (
                                <div className="card">
                                    <div className="field col-12">
                                        {/* <PickList
                                            id='picklist_assistants'
                                            source={picklistSourceValueAssistants}
                                            target={picklistTargetValueAssistants}
                                            sourceHeader="De"
                                            targetHeader="A"
                                            itemTemplate={(item) => <div>{item.first_name} {item.last_name}</div>}
                                            onChange={(e) => {
                                                setPicklistSourceValueAssistants(e.source);
                                                setPicklistTargetValueAssistants(e.target);
                                            }}
                                            sourceStyle={{ height: '200px' }}
                                            targetStyle={{ height: '200px' }}
                                            filter filterBy='username,email,first_name,last_name'
                                            filterMatchMode='contains'
                                            sourceFilterPlaceholder="Recherche" targetFilterPlaceholder="Recherche"
                                        >
                                        </PickList> */}
                                    </div></div>
                            )}
                            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
                                <Button
                                    color="inherit"
                                    disabled={activeStep === 0}
                                    onClick={handleBack}
                                // sx={{ mr: 1 }}
                                >
                                    Back
                                </Button>
                                <Box sx={{ flex: '1 1 auto' }} />
                                {isStepOptional(activeStep) && (
                                    <Button color="inherit" onClick={handleSkip}>
                                        Skip
                                    </Button>
                                )}
                                <Button onClick={handleNext}>
                                    {activeStep === steps.length - 1 ? 'Finish' : 'Next'}
                                </Button>
                            </Box>
                        </React.Fragment>
                    )}
                </div>
            </DialogContent>
        </Sidebar>
    </div >
    </>
        ;
};

export default CaseEditForm;


import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Toast } from 'primereact/toast';
import { FileUpload, FileUploadHandlerEvent, FileUploadHeaderTemplateOptions, FileUploadSelectEvent, FileUploadUploadEvent, ItemTemplateOptions, } from 'primereact/fileupload';
import { ProgressBar } from 'primereact/progressbar';
import { Button } from 'primereact/button';
import { Tooltip } from 'primereact/tooltip';
import { Tag } from 'primereact/tag';
import { createDriveFolder, deleteFile, retrieveDriveFolderFiles, uploadToGooglDrive } from '@/utils/gdrive/uploader_oauth';
import { ButtonGroup, Stack } from '@mui/material';
// import Image from 'next/image';
import { Image } from 'primereact/image';
import { ProgressSpinner } from 'primereact/progressspinner';
import { createClient } from '@/utils/supabase/client';
import { useSWRConfig } from 'swr';
import { AuthSession } from '@supabase/supabase-js';
type FileUploadFile = File & { objectURL: string, id: string, mimeType: string, type: string, zoom: string };

export default function CaseMediaUploader({ existingFiles, caseFolderId, caseId, filesUploadProgressSetter }: { existingFiles: FileUploadFile[], caseFolderId?: string, caseId?: number, filesUploadProgressSetter?: Function }) {
    const { mutate } = useSWRConfig()
    const [supaSession, setSupaSession] = useState<AuthSession | null>(null);

    const toast = useRef<Toast>(null);
    const fileUploadRef = useRef<FileUpload>(null);
    const [totalSize, setTotalSize] = useState(0);
    const [isUploading, setIsUploading] = useState(false);
    const [existingFiles_, setExistingFiles_] = useState<FileUploadFile[]>([]);
    const [gdriveLoading, setGdriveLoading] = useState(true)
    const handleProgress = (progress: number) => {
        filesUploadProgressSetter?.(progress);
    }
    const supabase = createClient();
    useEffect(() => {
        console.log("USE EFFECT")
        setGdriveLoading(false);
        setExistingFiles_(existingFiles!.map((file) => {
            //const icon = file.mimeType?.includes("stl") || file.type?.includes("stl") ? '/images/stl.png' : `https://drive.google.com/thumbnail?id=${file.id}&sz=w1000`
            const url = file.mimeType?.includes("stl") || file.type?.includes("stl") ? '/images/stl.png' : `https://drive.google.com/thumbnail?id=${file.id}&sz=w1000`
            console.log(url)
            const file_ = {
                objectURL: url,
                id: file.id,
                zoom: `https://drive.usercontent.google.com/download?id=${file.id}`,
                name: file.name!,
                type: file.mimeType! || file.type,
            }
            console.log(file_)
            return file_;
        }));
        fileUploadRef.current?.setUploadedFiles(existingFiles_);
        fileUploadRef.current?.setFiles(fileUploadRef.current?.getFiles().filter((el) => !existingFiles_.map((f) => f.name).includes(el.name)))


    }, [existingFiles,]);
    useEffect(() => {

        console.log("USE EFFECT ", caseId, existingFiles_)
        fileUploadRef.current?.setFiles(fileUploadRef.current?.getFiles().filter((el) => existingFiles_.map((f) => f.name).includes(el.name)))
        fileUploadRef.current?.setUploadedFiles(existingFiles_);

    }, [existingFiles_,]);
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
    // TODO Move as server actions
    const customUploader = async (event: FileUploadHandlerEvent) => {
        setGdriveLoading(true)

        console.log("###################  DRIVE customUploader #############################", event)
        let tempArray = []
        if (caseFolderId) {
            for (let index = 0; index < event.files.length; index++) {
                const file = event.files[index];
                const formData = new FormData();
                formData.append("file", file as File);
                formData.append("folder_id", caseFolderId);
                const result = await uploadToGooglDrive(formData);
                console.log(result)
                if (result) {
                    tempArray.push(...[...existingFiles_, result].map((file) => {
                        const icon = file.mimeType?.includes("stl") || file.type?.includes("stl") ? '/images/stl.png' : file.thumbnailLink!;
                        const url = file.mimeType?.includes("stl") || file.type?.includes("stl") ? '/images/stl.png' : `https://drive.google.com/thumbnail?id=${file.id}&sz=w1000`
                        console.log(url)
                        const file_: FileUploadFile = {
                            objectURL: url,
                            id: file.id!,
                            zoom: `https://drive.usercontent.google.com/download?id=${file.id}`,
                            name: file.name!,
                            type: file.mimeType || file.type,
                            // to_upload :existingFiles_.includes(file) ? null :  true
                        }
                        console.log(file_)
                        return file_;
                    }));
                }

            }

            setExistingFiles_(tempArray)
            await supabase.from("cases_drive_files").upsert(tempArray.map((file) => { return { case_id: caseId, id: file.id, name: file.name, type: file.type } }))
            console.log(tempArray)
        }
        else {
            const folder = await createDriveFolder(`${caseId}`);
            if (folder?.id) {
                const { data, error } = await supabase.from('cases').update({ gdrive_folder_id: folder.id }).eq('id', caseId!).select()
                console.log("////////////////////////////////////////////////", data)
                if (data) {
                    for (let index = 0; index < event.files.length; index++) {
                        const file = event.files[index];
                        const formData = new FormData()
                        formData.append("file", file as File);
                        formData.append("folder_id", folder!.id);
                        const result = await uploadToGooglDrive(formData)
                        console.log(caseFolderId)
                        console.log(existingFiles_)
                        tempArray.push(...[result].map((file) => {
                            const icon = file.mimeType?.includes("stl") || file.type?.includes("stl") ? '/images/stl.png' : file.thumbnailLink!;
                            const url = file.mimeType?.includes("stl") || file.type?.includes("stl") ? '/images/stl.png' : `https://drive.google.com/thumbnail?id=${file.id}&sz=w1000`
                            console.log(url)
                            const file_: FileUploadFile = {
                                objectURL: url,
                                id: file.id,
                                zoom: `https://drive.usercontent.google.com/download?id=${file.id}`,
                                name: file.name!,
                                type: file.mimeType! || file.type,
                                to_upload: existingFiles_.includes(file) ? null : true
                            }
                            console.log(file_)
                            return file_;
                        }));

                    }
                    setExistingFiles_(tempArray)

                    await supabase.from("cases_drive_files").upsert(tempArray.map((file) => { return { case_id: caseId, id: file.id, name: file.name, type: file.type } })).eq('case_id', caseId!)
                    console.log(tempArray)
                }
            }
        }
        setGdriveLoading(false)
        const { data : case_data, error:case_error } = await supabase.from('cases').update(
            supaSession?.user.app_metadata.role ==='super-prothesiste'?{
            PopupProth:1
        }:{PopupPrat:1}).match({'id':caseId})
    };
    const customUploader_ = async (event: FileUploadHandlerEvent) => {
        setGdriveLoading(true)

        console.log("###################  DRIVE customUploader #############################", event)
        let tempArray = []
        if (caseFolderId) {

            const files = event.files;
            const formData = new FormData();
            for (let i = 0; i < files.length; i++)
                formData.append(`files[]`, files[i] as File);
                formData.append("folder_id", caseFolderId);
                formData.append("case_id", `${caseId}`);

                const result = await uploadToGooglDrive(formData);
                console.log(result)


        }
        else {
            const folder = await createDriveFolder(`${caseId}`);
            if (folder.id) {
                const { data, error } = await supabase.from('cases').update({ gdrive_folder_id: folder.id }).eq('id', caseId!).select()
                console.log("////////////////////////////////////////////////", data)
                if (data) {
                    for (let index = 0; index < event.files.length; index++) {
                        const file = event.files[index];
                        const formData = new FormData()
                        formData.append("file", file as File);
                        formData.append("folder_id", folder!.id);
                        const result = await uploadToGooglDrive(formData)
                        console.log(caseFolderId)
                        console.log(existingFiles_)
                        tempArray.push(...[result].map((file) => {
                            const icon = file.mimeType?.includes("stl") || file.type?.includes("stl") ? '/images/stl.png' : file.thumbnailLink!;
                            const url = file.mimeType?.includes("stl") || file.type?.includes("stl") ? '/images/stl.png' : `https://drive.google.com/thumbnail?id=${file.id}&sz=w1000`
                            console.log(url)
                            const file_: FileUploadFile = {
                                objectURL: url,
                                id: file.id,
                                zoom: `https://drive.usercontent.google.com/download?id=${file.id}`,
                                name: file.name!,
                                type: file.mimeType! || file.type,
                                to_upload: existingFiles_.includes(file) ? null : true
                            }
                            console.log(file_)
                            return file_;
                        }));

                    }
                    setExistingFiles_(tempArray)

                    await supabase.from("cases_drive_files").upsert(tempArray.map((file) => { return { case_id: caseId, id: file.id, name: file.name, type: file.type } })).eq('case_id', caseId!)
                    console.log(tempArray)
                }
            }
        }
        setExistingFiles_(tempArray)
        await supabase.from("cases_drive_files").upsert(tempArray.map((file) => { return { case_id: caseId, id: file.id, name: file.name, type: file.type } }))
        console.log(tempArray)
        setGdriveLoading(false)
        mutate('/test00/cases')
    };

    const onTemplateSelect = (e: FileUploadSelectEvent) => {
        let _totalSize = totalSize;
        let files = e.files;

        for (let i = 0; i < files.length; i++) {
            _totalSize += files[i]?.size || 0;
        }

        setTotalSize(_totalSize);
    };

    const onTemplateUpload = (e: FileUploadUploadEvent) => {
        let _totalSize = 0;

        e.files.forEach((file) => {
            _totalSize += file.size || 0;
        });

        setTotalSize(_totalSize);
        toast.current?.show({ severity: 'info', summary: 'Success', detail: 'File Uploaded' });
    };

    const onTemplateRemove = (file: File, callback: Function) => {
        setTotalSize(totalSize - file.size);
        callback();
    };

    const onTemplateClear = () => {
        setTotalSize(0);
    };

    const headerTemplate = (options: FileUploadHeaderTemplateOptions) => {
        const { className, chooseButton, uploadButton, cancelButton } = options;
        const value = totalSize / 10000;
        const formatedValue = fileUploadRef && fileUploadRef.current ? fileUploadRef.current.formatSize(totalSize) : '0 B';

        return (
            <div className={className} style={{ backgroundColor: 'transparent', display: 'flex', alignItems: 'center', alignContent: 'center' }}>
                {chooseButton}
                {uploadButton}
                {cancelButton}
                {/* <Button type="button" icon="pi pi-eye" className="p-button-outlined p-button-rounded p-button-info ml-auto"></Button> */}
                {gdriveLoading && <ProgressSpinner style={{ width: '30px', height: '30px' }} strokeWidth="8" fill="var(--surface-ground)" animationDuration=".5s" />}
                {/* <div className="flex align-items-center gap-3 ml-auto">
                    <span>{formatedValue} / 1 MB</span>
                    <ProgressBar value={value} showValue={false} style={{ width: '10rem', height: '12px' }}></ProgressBar>
                </div> */}
            </div>
        );
    };

    const itemTemplate = (inFile: object, props: ItemTemplateOptions) => {
        const file = inFile as FileUploadFile;
        return (
            <Stack direction={'row'} alignContent={'center'} alignItems={'center'}>
                <div className="flex align-items-center overflow-hidden">
                    <Image preview style={{ aspectRatio: 'auto' }} referrerPolicy="no-referrer" alt={file.name} loading='eager' role="presentation" src={file.objectURL} width={'90'} />
                    <span className="flex flex-column text-left ml-3">
                        {/* {file.name} */}
                        {/* <small>{new Date().toLocaleDateString()}</small> */}
                    </span>
                </div>
                {/* <Tag value={props.formatSize} severity="warning" className="px-3 py-2" /> */}
                {/* <Button type="button" icon="pi pi-times" className="p-button-outlined p-button-rounded p-button-danger ml-auto"  /> */}
                <Stack direction='row' spacing={2}>
                    {/* {existingFiles_.map((file) => file.name).includes(file.name) && <Button type="button" icon="pi pi-eye" className="p-button-outlined p-button-rounded p-button-info ml-auto"></Button>} */}
                    {existingFiles_.map((file) => file.name).includes(file.name) && <Button type="button" icon="pi pi-download" className="p-button-outlined p-button-rounded p-button-warning ml-auto" onClick={() => { console.log(existingFiles_.filter((file_) => file.name === file_.name)[0]?.zoom); parent.open(existingFiles_.filter((file_) => file.name === file_.name)[0]?.zoom) }}></Button>}

                    {!existingFiles_.map((file) => file.name).includes(file.name) ?
                        <Button type="button" icon="pi pi-times" className="p-button-outlined p-button-rounded p-button-danger ml-auto" onClick={async () => { console.log(props); onTemplateRemove(file, props.onRemove) }} />
                        : <Button type="button" icon="pi pi-times" className="p-button-outlined p-button-rounded p-button-success ml-auto"
                            onClick={async () => { await supabase.from("cases_drive_files").delete().match({ id: file.id }); setExistingFiles_(existingFiles_.filter((file_) => file_.name !== file.name)); }} />

                    }
                </Stack>
            </Stack>
        );
    };

    const emptyTemplate = () => {
        return (
            <div className="flex align-items-center flex-column">
                <i className="pi pi-image mt-3 p-5" style={{ fontSize: '5em', borderRadius: '50%', backgroundColor: 'var(--surface-b)', color: 'var(--surface-d)' }}></i>
                {gdriveLoading && <ProgressSpinner style={{ width: '30px', height: '30px' }} strokeWidth="8" fill="var(--surface-ground)" animationDuration=".5s" />}

                <span style={{ fontSize: '1.2em', color: 'var(--text-color-secondary)' }} className="my-5">
                    Drag and Drop Image Here
                </span>
            </div>
        );
    };

    const chooseOptions = { icon: 'pi pi-fw pi-images', iconOnly: true, className: 'custom-choose-btn p-button-rounded p-button-outlined' };
    const uploadOptions = { icon: 'pi pi-fw pi-cloud-upload', iconOnly: true, className: 'custom-upload-btn p-button-success p-button-rounded p-button-outlined' };
    const cancelOptions = { icon: 'pi pi-fw pi-times', iconOnly: true, className: 'custom-cancel-btn p-button-danger p-button-rounded p-button-outlined' };


    return (
        <div >
            <Toast ref={toast}></Toast>

            <Tooltip target=".custom-choose-btn" content="Choose" position="bottom" />
            <Tooltip target=".custom-upload-btn" content="Upload" position="bottom" />
            <Tooltip target=".custom-cancel-btn" content="Clear" position="bottom" />

            <FileUpload ref={fileUploadRef} customUpload multiple maxFileSize={5368709120}
                accept="image/*, application/sla, application/vnd.ms-pki.stl, model/stl, model/x.stl-binary, model/x.stl-ascii"
                onUpload={onTemplateUpload} onSelect={onTemplateSelect} onError={onTemplateClear} onClear={onTemplateClear}
                headerTemplate={headerTemplate} itemTemplate={itemTemplate} emptyTemplate={emptyTemplate} contentStyle={{ height: 'calc(100vh - 200px)', overflowY: 'scroll' }}
                chooseOptions={chooseOptions} uploadOptions={uploadOptions} cancelOptions={cancelOptions}
                uploadHandler={customUploader}
                name="files[]"
                mode='advanced'
            />
        </div>
    )
}

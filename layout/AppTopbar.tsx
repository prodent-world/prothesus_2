/* eslint-disable @next/next/no-img-element */
'use client'
import Link from 'next/link';

import { AppTopbarRef, LayoutState } from '@/types';
import { CasesComments } from '@/types/schema';
import { createClient } from '@/utils/supabase/client';
import parse from 'html-react-parser';
import { useRouter } from 'next/navigation';
import { Badge } from 'primereact/badge';
import { DataView } from 'primereact/dataview';
import { Menu } from 'primereact/menu';
import { OverlayPanel } from 'primereact/overlaypanel';
import { Tag } from 'primereact/tag';
import { Toast } from 'primereact/toast';
import { classNames } from 'primereact/utils';
import { ChangeEventHandler, forwardRef, ReactNode, SetStateAction, useContext, useEffect, useImperativeHandle, useRef, useState } from 'react';
import useSWR from 'swr';
import { LayoutContext } from './context/layoutcontext';
import AppMenuHortizontal from './AppMenuH';
import { AuthSession } from '@supabase/supabase-js';
import Image from 'next/image';
import { ConfirmDialog, confirmDialog } from 'primereact/confirmdialog';
import { InputText } from 'primereact/inputtext';
import { Stack, Typography } from '@mui/material';
import { Button } from 'primereact/button';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBuilding, faFlaskVial, faTeeth, faTeethOpen, faTooth, faUserDoctor, faUserTie } from '@fortawesome/free-solid-svg-icons';
import { Password } from 'primereact/password';
import { Dialog } from 'primereact/dialog';
import { TreeSelect, TreeSelectSelectionKeysType } from 'primereact/treeselect';
import { Nullable } from 'primereact/ts-helpers';
import { TreeNode } from 'primereact/treenode';
import CustomSearchBox from '@/components/CustomSearchBox';
import { IconField } from 'primereact/iconfield';
import { InputIcon } from 'primereact/inputicon';
import 'instantsearch.css/themes/satellite.css';
import { Accordion, AccordionTab } from 'primereact/accordion';
import { Card } from 'primereact/card';
import useLocalStorage from '@/utils/hooks/useLocalStorage';
import { Avatar } from 'primereact/avatar';
import { useAuth } from './context/authcontext';

const AppTopbar = forwardRef<AppTopbarRef>((props, ref) => {
    const {user}= useAuth();
    const [password, setPassword] = useState<string>("");
    const [passwordConfirm, setPasswordConfirm] = useState<string>("");
    const [passwordDialogVisible, setPasswordDialogVisible] = useState<boolean>(false);
    const [searchQuery, setSearchQuery] = useState<string>("");
    const [searchDialogVisible, setSearchDialogVisible] = useState<boolean>(false);
    const [searchResults, setSearchResults] = useState({
        prices: [{ id: '1' },],
        cases: [{ id: '1' }, { id: '1' },],
        clinics: [],
        laboratories: [],
        dentists: [{ id: '1' }, { id: '1' }, { id: '1' },],
        prothesists: [],
        recents: [{ id: '1' }, { id: '1' }, { id: '1' }, { id: '1' },]
    });
    const [odontoImagesLS, setOdontoImagesLS] = useLocalStorage('odonto_images', {})



    const [nodes, setNodes] = useState<TreeNode[]>([]);
    const [selectedNodeKey, setSelectedNodeKey] = useState<TreeNode | null>(null);
    const handlePassword = (e: string) => {
        console.log(password)
        setPassword(e)
    }
    const handlePasswordConfirm = (e: string) => {
        console.log(passwordConfirm)
        setPasswordConfirm(e)

    }
    const supabase = createClient()
    const { data: cases, error: cases_error, isLoading: cases_isLoading } = useSWR('/test0oo/cases', async () => {
        const { data, error } = await supabase.from("cases").select(`*,clinic:clinic_id(name),laboratory:laboratory_id(*)`)
        console.log("cases topbar", data);
        // setNodes([
        //     {
        //         id: 'cases',
        //         draggable: false,
        //         droppable: false,

        //         label: 'Cas',
        //         leaf: true,
        //         children: [
        //             {
        //                 id: 'case_101',
        //                 label: 'Cas 101',
        //             }
        //         ]

        //     },
        //     {
        //         id: 'clinics',
        //         label: 'Cliniques/Cabinet',
        //         leaf: true,
        //         children: [
        //             {
        //                 id: 'praticiens',
        //                 label: 'Praticiens',
        //                 leaf: true,
        //                 children: [
        //                     {
        //                         id: 'clinic_101',
        //                         label: 'Clinique 101',
        //                     }
        //                 ]

        //             },
        //             {
        //                 id: 'clinic_101',
        //                 label: 'Clinique 101',
        //             }
        //         ]

        //     },

        //     {
        //         id: 'collaborators',
        //         label: 'Collaborateurs/Assistants',
        //         leaf: true,
        //         children: [
        //             {
        //                 id: 'clinic_101',
        //                 label: 'Clinique 101',
        //             }
        //         ]

        //     }
        // ])
        if (!error)
            return data
        else return []
    });
    const { data: cases_prices, error: cases_prices_error, isLoading: cases_prices_isLoading } = useSWR('/test0oo/cases_prices', async () => {
        const { data, error } = await supabase.from("cases_acts_prices").select(`*,act:act_id(*),laboratory:laboratory_id(*)`)
        console.log("cases_prices topbar", data);
        // setNodes([
        //     {
        //         id: 'cases',
        //         draggable: false,
        //         droppable: false,

        //         label: 'Cas',
        //         leaf: true,
        //         children: [
        //             {
        //                 id: 'case_101',
        //                 label: 'Cas 101',
        //             }
        //         ]

        //     },
        //     {
        //         id: 'clinics',
        //         label: 'Cliniques/Cabinet',
        //         leaf: true,
        //         children: [
        //             {
        //                 id: 'praticiens',
        //                 label: 'Praticiens',
        //                 leaf: true,
        //                 children: [
        //                     {
        //                         id: 'clinic_101',
        //                         label: 'Clinique 101',
        //                     }
        //                 ]

        //             },
        //             {
        //                 id: 'clinic_101',
        //                 label: 'Clinique 101',
        //             }
        //         ]

        //     },

        //     {
        //         id: 'collaborators',
        //         label: 'Collaborateurs/Assistants',
        //         leaf: true,
        //         children: [
        //             {
        //                 id: 'clinic_101',
        //                 label: 'Clinique 101',
        //             }
        //         ]

        //     }
        // ])
        if (!error)
            return data
        else return []
    });
    const { data: clinics, error: clinics_error, isLoading: clinics_isLoading } = useSWR('/test0oo/clinics', async () => {
        const { data, error } = await supabase.from("clinics").select(`*`)
        console.log("clinics topbar", data);

        if (!error)
            return data
        else return []
    });
    const { data: laboratories, error: laboratories_error, isLoading: laboratories_isLoading } = useSWR('/test0oo/laboratories', async () => {
        const { data, error } = await supabase.from("laboratories").select(`*`)
        console.log("laboratories topbar", data);

        if (!error)
            return data
        else return []
    });
    const { data: users, error: users_error, isLoading: users_isLoading } = useSWR('/test0oo/users_', async () => {
        const { data, error } = await supabase.from("users_profiles").select(`*,role:users_roles(role),clinic:clinic_id(name),laboratory:laboratory_id(name)`)
        console.log("users topbar", data);

        if (!error)
            return data
        else return []
    });
    const searchClient = {
        async search(requests: { params: { query: string; }; }[]) {
            const query = requests[0]?.params?.query || '';
            const { data, error } = await supabase
                .from('cases')
                .select('*')
                .textSearch('praticien || last_name_patient || first_name_patient || note ||  payment_status', query, { type: 'websearch' });
            return {
                results: [
                    {
                        hits: data?.map((item: { id: any; }) => ({ objectID: item.id, ...item })),
                        nbHits: data?.length,
                    },
                ],
            };
        },
    };

    const { data, error, isLoading } = useSWR('/test0/cases_comments_notifs', async () => {
        const { data, error } = await supabase.from("cases_comments").select(`*,user(first_name,last_name)`)
        console.log("cases_comments", data);
        if (!error)
            return data
        else return []
    });
    const toast = useRef(null);
    const router = useRouter();
    const getSeverity = (comment: CasesComments) => {
        // switch (comment.inventoryStatus) {
        //     case 'INSTOCK':
        //         return 'success';

        //     case 'LOWSTOCK':
        //         return 'warning';

        //     case 'OUTOFSTOCK':
        //         return 'danger';

        //     default:
        return null;
        // }
    };
    const getCaseProgress = (status: string) => {
        switch (status) {
            case "Nouveau":
                return { progress: '0%', color: 'bg-orange-500' };
            case "En cours":
                return { progress: '25%', color: 'bg-green-500' };
            case "Essai 1":
                return { progress: '50%', color: 'bg-green-500' };
            case "Essai Biscuit":
                return { progress: '60%', color: 'bg-green-500' };
            case "Livraison PMMA":
                return { progress: '70%', color: 'bg-blue-500' };
            case "Livraison":
                return { progress: '75%', color: 'bg-blue-500' };
            case "Terminé":
                return { progress: '100%', color: 'bg-red-500' };

            default:
                return { progress: '0%', color: 'bg-black-500' };
        }
    }
    const itemTemplate = (comment: CasesComments, index: number) => {
        return (
            <div className="col-12" key={comment.id}>
                <div className={classNames('flex flex-column xl:flex-row xl:align-items-start p-4 gap-4', { 'border-top-1 surface-border': index !== 0 })}>
                    {/* <img className="w-9 sm:w-16rem xl:w-10rem shadow-2 block xl:block mx-auto border-round" src={`https://primefaces.org/cdn/primereact/images/product/${product.image}`} alt={product.name} /> */}

                    <div className="flex flex-column sm:flex-row justify-content-between align-items-center xl:align-items-start flex-1 gap-4">

                        <div className="flex flex-column align-items-center sm:align-items-start gap-3">
                            <div className="flex align-items-center gap-3">
                                <Tag value={`Cas n° ${comment.case_id}`} severity={'info'}></Tag>
                                <Tag value={comment.id} severity={'warning'}></Tag>
                                {/* <Tag value={comment.user_id } severity={'success'}></Tag>                             */}
                            </div>
                            <div className=" font-bold ">{parse(comment.comment?.substring(0, 250))}{comment.comment?.length >= 250 && '...'}</div>
                            {/* <Rating value={product.rating} readOnly cancel={false}></Rating> */}
                            <div className="flex align-items-center gap-3">
                                <div className=" font-semibold ">{new Date(comment.created_at).toLocaleString('fr')} {new Date(comment.created_at).toLocaleTimeString('fr')}</div>
                                <span className="flex align-items-center gap-2">
                                    <i className="pi pi-user"></i>
                                    <span className="font-italic">{comment.user.first_name} {comment.user.last_name}</span>
                                </span></div>
                        </div>

                    </div>

                </div>
            </div>
        );
    };
    function itemTemplateCase(cas: any, layout: 'grid' | 'list' | (string & Record<string, unknown>)): ReactNode {
        return (
            <Link href={`/app/cases/${cas.id}`} prefetch>
                <Card
                    className="md:w-10rem"
                    title={<div className='text-lg'>Cas n° {cas.id}</div>}
                    subTitle={
                        <div className="flex flex-row gap-1 mt-1 text-600 text-xs align-items-center text-overflow-ellipsis	white-space-nowrap">
                            <i className={`pi ${user?.app_metadata.role === "super-prothesiste" || user?.app_metadata.role === "prothesiste" ? 'pi-building' : 'pi-user'} text-blue-500 `} />{user?.app_metadata.role === "super-prothesiste" || user?.app_metadata.role === "prothesiste" ? `${cas.clinic.name}` : `${cas.last_name_patient} ${cas.first_name_patient}`}
                        </div>
                    }
                >
                    <div className="mt-2 md:mt-0 flex flex-column gap-1 align-items-center ">
                        <div className="surface-300 border-round overflow-hidden w-full" style={{ height: '8px' }}>
                            <div className={`${getCaseProgress(cas.status).color} h-full`} style={{ width: getCaseProgress(cas.status).progress }} />
                        </div>
                        <span className="text-orange-500 ml-3 font-medium">{getCaseProgress(cas.status).progress}</span>
                    </div>
                </Card>
            </Link>
        )
    }
    const listTemplate = (items) => {
        if (!items || items.length === 0) return null;

        let list = items.map((comment: CasesComments, index: number) => {
            return itemTemplate(comment, index);
        });

        return <div className="grid grid-nogutter">{list}</div>;
    };
    const showTemplate = () => {
        // let password_ = ''
        // let passwordConfirm_ = ''
        // confirmDialog({
        //     // group: 'templating',
        //     tagKey: 'templating',
        //     header: 'Changement mot de passe',
        //     acceptLabel: 'Oui',
        //     rejectLabel: 'Non',
        //     message: (
        //         <div key="zatrmania" className="flex flex-column align-items-center w-full gap-3 border-bottom-1 surface-border">
        //             <i className="pi pi-key text-6xl text-primary-500"></i>
        //             <label htmlFor="password">Mot de passe</label>
        //             {password}
        //             <Password toggleMask  type='password' onChange={(e) => { console.log(password_); password_ = e.target.value; handlePassword(e.target.value) }} id="password" />
        //             {password !== passwordConfirm && <small id="password-error" className='p-error'>
        //                 Mot de passe non identique.
        //             </small>}
        //             <label htmlFor="password-confirm">Confirmer mot de passe</label>
        //             <Password toggleMask  type='password' onChange={(e) => { console.log(passwordConfirm_); passwordConfirm_ = e.target.value; handlePasswordConfirm(e.target.value) }} id="password-confirm" />
        //             {password !== passwordConfirm && <small id="password-confirm-error" className='p-error'>
        //                 Mot de passe non identique.
        //             </small>}
        //             <span>Prière de confirmer pour changer le mot de passe.</span>
        //         </div>
        //     ),
        //     accept: async () => {
        //         console.log("accept", password_, passwordConfirm_)
        //         const { data, error } = await supabase.auth.updateUser({
        //             password: password_
        //         })
        //     },
        //     reject: () => { }
        // });
        setPasswordDialogVisible(true)
    };
    const toothPriceTemplate = (price) => {

        return <Card className='col-3'>
            <Stack direction={'column'} alignItems={'center'}>
                <img className='h-4rem' src={odontoImagesLS[`${price.act.tooth_id}_${price.act.act_id}.jpg`] ?? '/images/tinted.png'} />
                <div className='text-base bold'>{price.act.act} - {price.act.tooth_id}</div>
                <Tag severity={'warning'} className='mt-2 text-sm'>{price.materiaux}</Tag>
                <Tag severity={'info'} icon={<FontAwesomeIcon icon={faFlaskVial} />} className='mt-2 text-sm'>{price.laboratory.name}</Tag>
                <Tag className='mt-2 text-sm bold'>{price.price.toFixed(2)} DA</Tag>
            </Stack>

        </Card>
    }
    const items = [
        {
            label: user?.app_metadata.role.toUpperCase(),
            items: [
                {
                    label: user?.app_metadata.role === "prothesiste" ? user?.app_metadata.laboratory_name : user?.app_metadata.role === "dentiste" ? user?.app_metadata.clinic_name : 'Prothesus',
                    icon: user?.app_metadata.role === "prothesiste" ? 'pi pi-times' : user?.app_metadata.role === "dentiste" ? 'pi pi-building' : 'pi pi-spin pi-cog',
                    items: []
                },
                {
                    key: "profile_menu_apptopbar",
                    label: user?.email,
                    icon: 'pi pi-at'
                },
                {
                    key: "recover_menu_apptopbar",
                    label: "Réinitialiser mot de passe",
                    icon: 'pi pi-key',
                    command: showTemplate
                },
                {
                    key: "signout_menu_apptopbar",
                    label: 'Quitter',
                    icon: 'pi pi-sign-out',
                    command: async () => {
                        //toast.current.show({ severity: 'success', summary: 'Success', detail: 'File created', life: 3000 });

                        const { error } = await supabase.auth.signOut()
                        router.push('/')
                    }
                }
            ]
        }
    ];

    const menuRight = useRef(null);
    const notifMenuRight = useRef(null);
    const { layoutConfig, layoutState, setLayoutState, onMenuToggle, showProfileSidebar } = useContext(LayoutContext);
    const menubuttonRef = useRef(null);
    const topbarmenuRef = useRef(null);
    const topbarmenubuttonRef = useRef(null);
    const onConfigButtonClick = () => {
        setLayoutState((prevState: LayoutState) => ({ ...prevState, configSidebarVisible: true }));
    };
    const onChatButtonClick = () => {
        setLayoutState((prevState: LayoutState) => ({ ...prevState, chatSidebarVisible: true }));
    };
    const onSearchButtonClick = () => {
        setSearchDialogVisible(!searchDialogVisible)
    };
    useImperativeHandle(ref, () => ({
        menubutton: menubuttonRef.current,
        topbarmenu: topbarmenuRef.current,
        topbarmenubutton: topbarmenubuttonRef.current
    }));
    // useEffect(() => {
    //     const getSession = async () => {
    //         const { data, error } = await supabase.auth.getSession()
    //         if (data.session) {
    //             setSupaSession(data.session)
    //             console.log("~~~~~~~~~~~~~~~~~~~~~~~~~@@@@@@@@", data.session)
    //         }
    //     }
    //     getSession()
    // }, [])

    const userTemplate = (item: any, layout?: (string & Record<string, unknown>) | 'grid' | 'list' | undefined): ReactNode => {
        return <Card
            title={
                <Stack spacing={3}
                    justifyContent={'center'}
                    alignItems={'center'}
                    alignContent={'center'}
                    justifyItems={'center'}
                    className='w-8rem'
                >
                    <Avatar icon={item.laboratory_id ? <FontAwesomeIcon icon={faTeethOpen} /> : <FontAwesomeIcon icon={faUserDoctor} />} size="xlarge" shape="circle" />
                    <div className='text-sm white-space-normal w-8rem text-center'>{item.first_name} {item.last_name}</div>
                    {item.laboratory ? <Tag className='text-sm white-space-normal w-8rem text-center'>{item.laboratory?.name}</Tag> :
                        <Tag className='text-sm white-space-normal w-8rem text-center'>{item.clinic?.name}</Tag>
                    }
                </Stack>
            }>
        </Card>
    }

    function labItemTemplate(item: any, layout?: 'grid' | 'list' | (string & Record<string, unknown>) | undefined): ReactNode {

        return (<Card title={
            <Stack
                justifyContent={'center'}
                alignItems={'center'}
                alignContent={'center'}
                justifyItems={'center'}
                direction={'row'} spacing={2}
            >
                <Avatar icon={<FontAwesomeIcon className='text-blue-500 text-xl' icon={faFlaskVial} />} size="xlarge" shape="circle" />

                <div className='text-sm'>{item.name}</div></Stack>
        } className='w-16rem'>
        </Card>);
    }
    function clinicItemTemplate(item: any, layout?: 'grid' | 'list' | (string & Record<string, unknown>) | undefined): ReactNode {
        return <Card title={
            <Stack
                justifyContent={'center'}
                alignItems={'center'}
                alignContent={'center'}
                justifyItems={'center'}
                direction={'row'} spacing={2}
            >
                <Avatar icon={
                    <span className="fa-layers fa-fw fa-lg">

                        <FontAwesomeIcon icon={faBuilding} />
                        {/* <FontAwesomeIcon icon={faTooth} size='xs' color='blue'/> */}
                    </span>
                } size="xlarge" shape="circle" />
                <div className='text-sm'>{item.name}</div>
            </Stack>
        } className='w-16rem'></Card>;
    }

    return (
        <div className="layout-topbar">
            <Link href="/" className="layout-topbar-logo">
                {user?.app_metadata.role.includes("prothesiste") && <Image loading='eager' src={`/layout/images/tooth.png`} width={28} height={28} alt="logo" />}
                {user?.app_metadata.role.includes("dentiste") && <Image loading='eager' src={`/layout/images/tooth_d.png`} width={28} height={28} alt="logo" />}
                {user?.app_metadata.role === "admin" && <Image loading='eager' src={`/layout/images/tooth_a.png`} width={28} height={28} alt="logo" />}
                <Stack alignContent={'center'} alignItems={'center'}>
                    <span>Prothesus</span>
                    <span style={{ fontSize: 10 }}>{user?.app_metadata.role.includes("prothesiste") ? user?.app_metadata.laboratory_name : user?.app_metadata.role.includes("dentiste") ? user?.app_metadata.clinic_name : 'ADMIN'}</span>
                </Stack>
            </Link>
            <button ref={menubuttonRef} type="button" className="p-link layout-menu-button layout-topbar-button" onClick={onMenuToggle}>
                <i className="pi pi-bars" />
            </button>
            <button ref={topbarmenubuttonRef} type="button" className="p-link layout-topbar-menu-button layout-topbar-button" onClick={showProfileSidebar}>
                <i className="pi pi-ellipsis-v" />
            </button>
            {/* <AppMenuHortizontal /> */}
            {/* <div className={classNames('layout-topbar-menu', { 'layout-topbar-menu-mobile-active': layoutState.profileSidebarVisible })}>
                <IconField iconPosition="left" >
                    <InputIcon className="pi pi-search">

                    </InputIcon>
                    <IconField iconPosition="right" >
                        <InputText className='w-29rem pl-6' value={searchQuery} placeholder="Search" onChange={(event) => { setSearchDialogVisible(true), setSearchQuery(event.target.value) }} />
                        {searchQuery !== '' && <InputIcon className="pi pi-spin pi-spinner"> </InputIcon>}
                    </IconField>
                </IconField>
            </div> */}
            <div ref={topbarmenuRef} className={classNames('layout-topbar-menu', { 'layout-topbar-menu-mobile-active': layoutState.profileSidebarVisible })}>
                {/* <Menu model={data?.data.results.map((comment)=>{console.log(comment);return {key :comment.id,label: parse(sanitizeHtml(comment.comment)),icon: 'pi pi-refresh'}} )} popup ref={notifMenuRight} id="popup_menu_notifications" popupAlignment="right" /> */}
                <Menu model={items} popup ref={menuRight} id="popup_menu_profile" popupAlignment="right" style={{ width: "20rem" }} />
                <Toast ref={toast} />
                <ConfirmDialog key='password-reset-dlg' tagKey='templating' />
                {/* <TreeSelect lang='fr'   pt={{tokenLabel:{placeholder:'ddddd'}}}  filterLocale='fr'  display='chip' value={selectedNodeKey} onChange={(e) => setSelectedNodeKey(e.value)} options={nodes} 
                filter className="md:w-20rem w-full" placeholder="Select Item"></TreeSelect> */}
                {/* <CustomSearchBox searchClient={searchClient} indexName={'cases'} /> */}

                <button type="button" className="p-link layout-topbar-button" onClick={onSearchButtonClick}>
                    <i className="pi pi-search"></i>
                    <span>Recherche</span>
                </button>

                <button type="button" className="p-link layout-topbar-button" onClick={onChatButtonClick}>
                    <i className="pi pi-envelope  p-overlay-badge"><Badge
                        style={{ display: "block !important" }}
                        value={`${user?.app_metadata.role.includes("prothesiste") ?
                            cases?.filter((cas) => cas.PopupProth === 1).length || 0 : cases?.filter((cas) => cas.PopupPrat === 1).length || 0}`}
                        severity="danger"
                    /></i>
                    <span>Chat</span>
                </button>
                <button type="button" className="p-link layout-topbar-button" onClick={onConfigButtonClick}>
                    <i className="pi pi-palette"></i>
                    <span>Settings</span>
                </button>
                <button type="button" className="p-link layout-topbar-button" onClick={(event) => menuRight.current?.toggle(event)}>
                    {/* <i className="pi pi-user"></i> */}
                    {/* <Image src={user?.app_metadata.role === "prothesiste" ? '/images/lab.png' :user?.app_metadata.role === "dentiste" ? '/images/clinic.png':'/images/admin.png'} height={28} width={28} alt={''} /> */}
                    {/* <span>Profile</span> */}
                    {user?.app_metadata.role.includes("prothesiste") && <FontAwesomeIcon size={'xl'} icon={faTeethOpen} />}
                    {user?.app_metadata.role.includes("dentiste") && <FontAwesomeIcon size={'xl'} icon={faUserDoctor} />}
                    {user?.app_metadata.role === "admin" && <FontAwesomeIcon size={'xl'} icon={faUserTie} />}
                </button>
            </div>
            <Dialog resizable
                closeOnEscape
                keepInViewport
                className='w-8 h-5'
                visible={searchDialogVisible}
                onHide={() => { setSearchQuery(''); setSearchDialogVisible(false) }}
                header={
                    <IconField iconPosition="left" >
                        <InputIcon className="pi pi-search">
                        </InputIcon>
                        <IconField iconPosition="right" >
                            <InputText className='w-full pl-6' value={searchQuery} placeholder="Recherche" onChange={(event) => { setSearchDialogVisible(true), setSearchQuery(event.target.value) }} />
                            {searchQuery !== '' && <InputIcon className="pi pi-spin pi-spinner"> </InputIcon>}
                        </IconField>
                    </IconField>
                }
            >
                {/* ------------ search results ------------- */}
                <Accordion activeIndex={0}>
                    {/* CAS */}
                    <AccordionTab
                        header={
                            <Stack direction={'row'}
                                justifyContent={'space-between'}
                                alignItems={'center'}
                            >
                                <Typography className='text-primary bold' variant='h6'>Cas</Typography>
                                <Badge value={cases?.filter(
                                    (cas) => `${cas.id}`.includes(searchQuery.toLowerCase()) || cas.first_name_patient?.toLowerCase().includes(searchQuery.toLowerCase()) || cas.last_name_patient?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                        cas.praticien?.toLowerCase().includes(searchQuery.toLowerCase()) || cas.note?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                        cas.payment_status?.toLowerCase().includes(searchQuery.toLowerCase()) || cas.status?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                        cas.clinic?.name?.toLowerCase().includes(searchQuery.toLowerCase()) || cas.laboratory?.name?.toLowerCase().includes(searchQuery.toLowerCase())
                                ).length}></Badge>
                            </Stack>
                        }
                    >
                        {/* <Stack className='w-full bg-blue-300' direction={'column'} spacing={'2'}>
                            {cases?.filter(
                                (cas) => cas.first_name_patient?.toLowerCase().includes(searchQuery.toLowerCase()) || cas.last_name_patient?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                    cas.praticien?.toLowerCase().includes(searchQuery.toLowerCase()) || cas.note?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                    cas.payment_status?.includes(searchQuery) || cas.status?.includes(searchQuery) ||
                                    cas.clinic?.name?.toLowerCase().includes(searchQuery.toLowerCase()) || cas.laboratory?.name?.toLowerCase().includes(searchQuery.toLowerCase())
                            ).map((cas) => <Link href={`/app/cases/${cas.id}`}><div>CAS n° {cas.id}</div></Link>)}
                        </Stack> */}
                        <DataView pt={{
                            grid: ({ state }) => ({
                                style: {
                                    gridGap: '10px'
                                }
                            })
                        }} paginator rows={8} className='w-full' value={

                            cases?.filter(
                                (cas) => `${cas.id}`.includes(searchQuery.toLowerCase()) || cas.first_name_patient?.toLowerCase().includes(searchQuery.toLowerCase()) || cas.last_name_patient?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                    cas.praticien?.toLowerCase().includes(searchQuery.toLowerCase()) || cas.note?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                    cas.payment_status?.toLowerCase().includes(searchQuery.toLowerCase()) || cas.status?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                    cas.clinic?.name?.toLowerCase().includes(searchQuery.toLowerCase()) || cas.laboratory?.name?.toLowerCase().includes(searchQuery.toLowerCase())
                            )
                        } itemTemplate={itemTemplateCase}></DataView>
                    </AccordionTab>
                    {/* CLINIQUES */}
                    <AccordionTab
                        header={
                            <Stack direction={'row'}
                                justifyContent={'space-between'}
                                alignItems={'center'}
                            >
                                <Typography className='text-primary bold' variant='h6'>Cliniques/Cabinets</Typography>
                                <Badge value={clinics?.filter(
                                    (clinic) => clinic.name?.toLowerCase().includes(searchQuery.toLowerCase())
                                ).length}></Badge>
                            </Stack>
                        }
                    >
                        <DataView
                            paginator
                            rows={8}
                            className='w-full'
                            itemTemplate={clinicItemTemplate}
                            value={clinics?.filter(
                                (clinic) => clinic.name?.toLowerCase().includes(searchQuery.toLowerCase())
                            )}>
                        </DataView>
                    </AccordionTab>
                    {/* LABORATOIRES */}
                    <AccordionTab
                        header={
                            <Stack direction={'row'}
                                justifyContent={'space-between'}
                                alignItems={'center'}
                            >
                                <Typography className='text-primary bold' variant='h6'>Laboratoires</Typography>
                                <Badge value={laboratories?.filter(
                                    (lab) => lab.name?.toLowerCase().includes(searchQuery.toLowerCase())
                                ).length}></Badge>
                            </Stack>
                        }
                    >
                        <DataView className='w-full'
                            itemTemplate={labItemTemplate}
                            paginator
                            rows={8}
                            value={laboratories?.filter(
                                (lab) => lab.name?.toLowerCase().includes(searchQuery.toLowerCase())
                            )}></DataView>

                    </AccordionTab>
                    {/* DENTITES */}
                    <AccordionTab
                        header={
                            <Stack direction={'row'}
                                justifyContent={'space-between'}
                                alignItems={'center'}
                            >
                                <Typography className='text-primary bold' variant='h6'>Praticiens</Typography>
                                <Badge value={users?.filter(user => (user.first_name?.toLowerCase().includes(searchQuery.toLowerCase()) || user.last_name?.toLowerCase().includes(searchQuery.toLowerCase())) && (user.role.role === 'dentiste' || user.role.role === 'super-dentiste')).length}></Badge>
                            </Stack>
                        }
                    >
                        <DataView
                            paginator rows={8}
                            itemTemplate={userTemplate}
                            value={users?.filter(user => (user.first_name?.toLowerCase().includes(searchQuery.toLowerCase()) || user.last_name?.toLowerCase().includes(searchQuery.toLowerCase())) && (user.role.role === 'dentiste' || user.role.role === 'super-dentiste'))}>
                        </DataView>
                    </AccordionTab>
                    {/* PROTHESISTE */}
                    <AccordionTab
                        header={
                            <Stack direction={'row'}
                                justifyContent={'space-between'}
                                alignItems={'center'}
                            >
                                <Typography className='text-primary bold' variant='h6'>Prothésistes</Typography>
                                <Badge value={users?.filter(user => (user.first_name?.toLowerCase().includes(searchQuery.toLowerCase()) || user.last_name?.toLowerCase().includes(searchQuery.toLowerCase())) && (user.role.role === 'prothesiste' || user.role.role === 'super-prothesiste')).length}></Badge>
                            </Stack>
                        }
                    >
                        <DataView paginator rows={8} className='w-full bg-blue-300' itemTemplate={userTemplate}
                            value={users?.filter(user => (user.first_name?.toLowerCase().includes(searchQuery.toLowerCase()) || user.last_name?.toLowerCase().includes(searchQuery.toLowerCase())) && (user.role.role === 'prothesiste' || user.role.role === 'super-prothesiste'))}>
                        </DataView>
                    </AccordionTab>
                    {/* TARIFS */}
                    <AccordionTab
                        header={
                            <Stack direction={'row'}
                                justifyContent={'space-between'}
                                alignItems={'center'}
                            >
                                <Typography className='text-primary bold' variant='h6'>Tarifs</Typography>
                                <Badge value={cases_prices?.filter(price => price.act.act?.toLowerCase().includes(searchQuery.toLowerCase())
                                    || `${price.act.tooth_id}`.toLowerCase().includes(searchQuery.toLowerCase())
                                    || price.laboratory.name?.toLowerCase().includes(searchQuery.toLowerCase())
                                    || price.materiaux?.toLowerCase().includes(searchQuery.toLowerCase())
                                )
                                    .length}></Badge>
                            </Stack>
                        }
                    >
                        {/* <div className='grid w-full gap-1  justify-content-center'> */}
                        <DataView rows={8} paginator value={cases_prices?.filter(price => price.act.act?.toLowerCase().includes(searchQuery.toLowerCase())
                            || `${price.act.tooth_id}`.toLowerCase().includes(searchQuery.toLowerCase())
                            || price.laboratory.name?.toLowerCase().includes(searchQuery.toLowerCase())
                            || price.materiaux?.toLowerCase().includes(searchQuery.toLowerCase())
                        )

                        } itemTemplate={toothPriceTemplate}>
                        </DataView>
                        {/* </div> */}
                    </AccordionTab>
                </Accordion>
                {/* ----------------------------------------- */}
            </Dialog>
            <Dialog visible={passwordDialogVisible} onHide={() => { setPasswordDialogVisible(false); }}
                header={<div className="inline-flex align-items-center justify-content-center gap-2">
                    <i className="pi pi-key text-2xl text-primary-500"></i>

                    <span className="font-bold white-space-nowrap">Changement mot de passe</span>
                </div>}
                footer={<Stack className='w-full' direction={'row'} alignContent={'center'} alignItems={'center'} alignSelf={'center'}>
                    <Button className='w-6' label="Annuler" severity={'danger'} icon="pi pi-times" onClick={() => setPasswordDialogVisible(false)} autoFocus />
                    <Button disabled={password !== passwordConfirm || (password.length === 0 || passwordConfirm.length === 0)} className='w-full' severity={'success'} label="Confirmer" icon="pi pi-check" onClick={() => setPasswordDialogVisible(false)} autoFocus />
                </Stack>}
            >
                <div key="zatrmania" className="flex flex-column align-items-center w-full gap-3 border-bottom-1 surface-border">
                    <label htmlFor="password">Mot de passe</label>
                    <Password toggleMask type='password' onChange={(e) => { handlePassword(e.target.value) }} inputId="password" id="password" />
                    {true && <small style={{ visibility: password !== passwordConfirm ? 'visible' : 'hidden' }} id="password-error" className='p-error'>
                        Mot de passe non identique.
                    </small>}
                    <label htmlFor="password-confirm">Confirmer mot de passe</label>
                    <Password toggleMask type='password' onChange={(e) => { handlePasswordConfirm(e.target.value) }} inputId="password-confirm" id="password-confirm" />
                    {true && <small style={{ visibility: password !== passwordConfirm ? 'visible' : 'hidden' }} id="password-confirm-error" className='p-error'>
                        Mot de passe non identique.
                    </small>}
                    <span>Prière de confirmer pour changer le mot de passe.</span>
                </div>
            </Dialog>
        </div>
    );
});

AppTopbar.displayName = 'AppTopbar';

export default AppTopbar;

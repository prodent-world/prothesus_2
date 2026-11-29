/* eslint-disable @next/next/no-img-element */

import React, { useContext } from 'react';

import { LayoutContext } from './context/layoutcontext';
import { MenuContext, MenuProvider } from './context/menucontext';
import Link from 'next/link';
import { AppMenuItem } from '@/types';
import { faFlaskVial } from '@fortawesome/free-solid-svg-icons'
import { Menubar } from 'primereact/menubar';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { classNames } from 'primereact/utils';
import { MenuItem } from 'primereact/menuitem';
import { Can } from '@/app/Can';
import AppMenuitemH from './AppMenuitemH';

const AppMenuHortizontal: React.FC = ({ }) => {
    const { layoutConfig } = useContext(LayoutContext);
    const router = useRouter()
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const { activeMenu, setActiveMenu } = useContext(MenuContext);
    const model: AppMenuItem[] = [

        { label: 'Tableau de bord', icon: 'pi pi-fw pi-home', to:'/app' },
        {
            label: 'Cas', icon: 'pi pi-fw pi-receipt',
            items: [
                {
                    label: 'Tous',
                    // template : AppMenuitem,
                    icon: 'pi pi-fw pi-eye',
                    
                    // command:(e,item)=> router.push('/app/cases',
                    to:"/app/cases"
                },
                {
                    label: 'Nouveaux',
                    icon: 'pi pi-fw pi-sparkles',
                    to:"/app/cases/new_cases"
                },
                {
                    label: 'En cours',
                    icon: 'pi pi-spin pi-spinner',
                    to:"/app/cases/progress_cases"
                },
                {
                    label: 'Closs',
                    icon: 'pi pi-fw pi-check-square',
                    to:"/app/cases/finished"
                },
                {
                    label: 'Commentaires',
                    icon: 'pi pi-fw pi-comments',
                    to:"/app/cases/cases_comments"
                },
            ]
        },

        {
            label: 'Actes', icon: 'pi pi-fw pi-hammer',
            items: [
                {
                    label: 'Tous',
                    icon: 'pi pi-fw pi-eye',
                    to:'/app/acts'
                },
            ]
        },

        // {
        //     label: 'Paiements', icon: 'pi pi-fw pi-money-bill',command:(e,item)=> router.push('/app/payments', 
        // },

        { label: 'Laboratoires', iconFA: faFlaskVial, to:'/app/labs' },
        { label: 'Cliniques', icon: 'pi pi-fw pi-building', to:'/app/clinics' },
        {
            label: 'Tarifs des travaux',
            icon: 'pi pi-fw pi-microsoft',
            to:"/app/acts/prices"
        },
        {
            label: 'Paramètres', icon: 'pi pi-fw pi-cog',
            items: [
                { label: 'Général', icon: 'pi pi-fw pi-users', to:"/app/config" },
                { label: 'Utilisateurs', icon: 'pi pi-fw pi-users', to:"/app/config/users" },
                {
                    label: 'Actes', icon: 'pi pi-fw pi-hammer',
                    items: [
                        {
                            label: 'Tous',
                            icon: 'pi pi-fw pi-eye',
                            to:'/app/acts'
                        },
                    ]
                },
            ]
        },
    ];  
    // const model: AppMenuItem[] = [

    //     { label: 'Tableau de bord', icon: 'pi pi-fw pi-home', command: (e, item) => router.push('/app') },
    //     {
    //         label: 'Cas', icon: 'pi pi-fw pi-receipt',
    //         items: [
    //             {
    //                 label: 'Tous',
    //                 // template : AppMenuitem,
    //                 icon: 'pi pi-fw pi-eye',
                    
    //                 // command:(e,item)=> router.push('/app/cases'),
    //                 command: (e, item) => router.push("/app/cases")
    //             },
    //             {
    //                 label: 'Nouveaux',
    //                 icon: 'pi pi-fw pi-sparkles',
    //                 command: (e, item) => router.push("/app/cases/new_cases")
    //             },
    //             {
    //                 label: 'En cours',
    //                 icon: 'pi pi-spin pi-spinner',
    //                 command: (e, item) => router.push("/app/cases/progress_cases")
    //             },
    //             {
    //                 label: 'Closs',
    //                 icon: 'pi pi-fw pi-check-square',
    //                 command: (e, item) => router.push("/app/cases/finished")
    //             },
    //             {
    //                 label: 'Commentaires',
    //                 icon: 'pi pi-fw pi-comments',
    //                 command: (e, item) => router.push("/app/cases/cases_comments")
    //             },
    //         ]
    //     },



    //     // {
    //     //     label: 'Paiements', icon: 'pi pi-fw pi-money-bill',command:(e,item)=> router.push('/app/payments'), 
    //     // },

    //     { label: 'Laboratoires', iconFA: faFlaskVial, command: (e, item) => router.push('/app/labs') },
    //     { label: 'Cliniques', icon: 'pi pi-fw pi-building', command: (e, item) => router.push('/app/clinics') },
    //     {
    //         label: 'Tarifs des soins',
    //         icon: 'pi pi-fw pi-microsoft',
    //         command: (e, item) => router.push("/app/acts/prices")
    //     },
    //     {
    //         label: 'Paramètres', icon: 'pi pi-fw pi-cog',
    //         items: [
    //             { label: 'Général', icon: 'pi pi-fw pi-users', command: (e, item) => router.push("/app/config") },
    //             { label: 'Utilisateurs', icon: 'pi pi-fw pi-users', command: (e, item) => router.push("/app/config/users") },
    //             {
    //                 label: 'Actes', icon: 'pi pi-fw pi-hammer',
    //                 items: [
    //                     {
    //                         label: 'Tous',
    //                         icon: 'pi pi-fw pi-eye',
    //                         command: (e, item) => router.push('/app/acts')
    //                     },
    //                 ]
    //             },
    //         ]
    //     },
    // ];

    return (
        <MenuProvider>
            {/* <Menubar 
            
            // pt={{
            //     menuitem:(options)=>{return{
                    
            //         className:classNames({'active-route': pathname ==='/app/cases'})  
            //     }}
            // }} 
            unstyled={false} model={model} className='w-full static-top-menu'
                style={{
                    padding: '0.5rem',
                    background: 'none',
                    color: '#4b5563',
                    border: 'none',
                    borderRadius: 'none',
                    // display:'none'
                }}
            /> */}
            <ul className="layout-menu-horizontal static-top-menu">
                {model.map((item, i) => {
                    return !item?.seperator ? <Can I="read" a={item.label}><AppMenuitemH item={item} root={false} index={i} key={item.label + item.to} /></Can> : <li className="menu-separator"></li>;
                })}
            </ul>
        </MenuProvider>
    );
};

export default AppMenuHortizontal;

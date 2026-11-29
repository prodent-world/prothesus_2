/* eslint-disable @next/next/no-img-element */

import React, { useContext } from 'react';
import AppMenuitem from './AppMenuitem';
import { LayoutContext } from './context/layoutcontext';
import { MenuProvider } from './context/menucontext';
import Link from 'next/link';
import { AppMenuItem } from '@/types';
import { fa1, faCookie, faFlaskVial, faTeeth, faTruckFast, faUsers } from '@fortawesome/free-solid-svg-icons'
import { Galleria } from 'primereact/galleria';
import { Carousel } from 'primereact/carousel';
import { Image } from 'primereact/image';
import { Can } from '@/app/Can';
import { Stack } from '@mui/material';
import { Card } from 'primereact/card';

const AppMenu = () => {
    const { layoutConfig } = useContext(LayoutContext);

    const model: AppMenuItem[] = [

        {
            label: 'Prothesus',
            id: 'prothesus_app',
            items: [
                { id: 'prothesus_app_dashboard', label: 'Tableau de bord', icon: 'pi pi-fw pi-home', to: '/app' },
                {
                    label: 'Cas', icon: 'pi pi-fw pi-receipt',
                    id: 'prothesus_app_cases',
                    items: [
                        {
                            id: 'prothesus_app_cases_all',
                            label: 'Tous',
                            icon: 'pi pi-fw pi-eye',
                            to: '/app/cases',
                        },
                        {
                            id: 'prothesus_app_cases_new',
                            label: 'Nouveaux',
                            icon: 'pi pi-fw pi-sparkles',
                            to: "/app/cases/new_cases"
                        },
                        {
                            id: 'prothesus_app_cases_inprogress',
                            label: 'En cours',
                            icon: 'pi pi-spin pi-spinner',
                            to: "/app/cases/progress_cases"
                        },
                        {
                            id: 'prothesus_app_cases_1stry',
                            label: 'Essai 1',
                            iconFA: fa1,
                            to: "/app/cases/cases_try_one"
                        },
                        {
                            id: 'prothesus_app_cases_biscuit',
                            label: 'Essai Biscuit',
                            iconFA: faCookie,
                            to: "/app/cases/cases_try_biscuit"
                        },
                        {
                            id: 'prothesus_app_cases_delpmma',
                            label: 'Livraison PMMA',
                            iconFA: faTruckFast,
                            to: "/app/cases/cases_prototype"
                        },
                        {
                            id: 'prothesus_app_cases_delivery',
                            label: 'Livraison',
                            iconFA: faTruckFast,
                            to: "/app/cases/cases_delivery"
                        },
                        {
                            id: 'prothesus_app_cases_finished',
                            label: 'Terminés',
                            icon: 'pi pi-fw pi-check-square',
                            to: "/app/cases/finished"
                        },
                        {
                            id: 'prothesus_app_cases_comments',
                            label: 'Commentaires',
                            icon: 'pi pi-fw pi-comments',
                            to: "/app/cases/cases_comments"
                        },

                    ]
                },
                // {label: 'Paiements', icon: 'pi pi-fw pi-money-bill', to: '/app/payments' },
                { id: 'prothesus_app_labs', label: 'Laboratoires', iconFA: faFlaskVial, to: '/app/labs' },
                { id: 'prothesus_app_collabs', label: 'Collaborateurs', iconFA: faUsers, to: '/app/collaborators' },
                { id: 'prothesus_app_clinics', label: 'Cliniques', icon: 'pi pi-fw pi-building', to: '/app/clinics' },
                {
                    id: 'prothesus_app_acts', label: 'Actes', icon: 'pi pi-fw pi-hammer', to: '/app/acts'
                },
                {
                    id: 'prothesus_app_acts_prices',
                    label: 'Tarifs des travaux',
                    icon: 'pi pi-fw pi-microsoft',
                    to: "/app/acts/prices"
                },
                {
                    id: 'prothesus_app_config',
                    label: 'Paramètres', icon: 'pi pi-fw pi-cog',
                    items: [
                        { id: 'prothesus_app_config_genral', label: 'Général', icon: 'pi pi-fw pi-users', to: "/app/config" },
                        { id: 'prothesus_app_config_users', label: 'Utilisateurs', icon: 'pi pi-fw pi-users', to: "/app/config/users" },
                        {
                            id: 'prothesus_app_config_acts',
                            label: 'Actes', icon: 'pi pi-fw pi-hammer',
                            items: [
                                {
                                    id: 'prothesus_app_config_acts_all',
                                    label: 'Tous',
                                    icon: 'pi pi-fw pi-eye',
                                    to: '/app/acts'
                                },
                            ]
                        },
                    ]
                },
            ]
        },
        // {
        //     label: 'ProDents',
        //     items: [
        //         { label: 'Tableau de bord', icon: 'pi pi-fw pi-home', to: '/app' },
        //         {
        //             label: 'Cas', icon: 'pi pi-fw pi-receipt',
        //             items: [
        //                 {
        //                     label: 'Tous',
        //                     icon: 'pi pi-fw pi-eye',
        //                     to: '/app/cases',
        //                 },
        //                 {
        //                     label: 'Nouveaux',
        //                     icon: 'pi pi-fw pi-sparkles',
        //                     to: "/app/cases/new_cases"
        //                 },
        //                 {
        //                     label: 'En cours',
        //                     icon: 'pi pi-spin pi-spinner',
        //                     to: "/app/cases/progress_cases"
        //                 },
        //                 {
        //                     label: 'Closs',
        //                     icon: 'pi pi-fw pi-check-square',
        //                     to: "/app/cases/finished"
        //                 },
        //             ]
        //         },
        //         {
        //             label: 'Actes', icon: 'pi pi-fw pi-hammer',
        //             items: [
        //                 {
        //                     label: 'Tous',
        //                     icon: 'pi pi-fw pi-eye',
        //                     to: '/app/acts'
        //                 },
        //                 {
        //                     label: 'Tarifs',
        //                     icon: 'pi pi-fw pi-microsoft',
        //                     to: "/app/acts_prices"
        //                 },
        //             ]
        //         },
        //         { label: 'Rendez-Vous', iconFA: faFlaskVial, to: '/app/scheduler' },

        //     ]
        // }
    ];
    const productTemplate = (product) => {
        return (
            // <div className='card w-full' style={{height:195}}>
            product.src.includes('youtube') ? <iframe className='w-18rem h-13rem' src="https://www.youtube.com/embed/SFJ7xj4IV5s?si=Z8tMXJCYI_fzmzGB" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
                : <Card style={{ background: `url('${product.src}')`, backgroundSize: 'contain', height: '18rem', width: '13rem' }} ></Card>
            // <Image preview className='card border-solid border-1 border-round' width='140px' src={product.src}></Image>
            // </div>
        )
    }
    return (
        <MenuProvider>
            <div key='main-menu-div'>
                <ul className="layout-menu">
                    {model.map((item, i) => {
                        return !item?.seperator ?
                            <Can  I="read" a={item.label}>
                                <AppMenuitem key={'prothesus-app-root'} item={item} root={true} index={i} />
                            </Can> :
                            <li className="menu-separator"></li>;
                    })}

                    {/* <Link href="https://blocks.primereact.org" target="_blank" style={{ cursor: 'pointer' }}>
                    <img alt="Prime Blocks" className="w-full mt-3" src={`https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCltHiUJ3i10mT5E2mTVtOMp_UtfjgqhPONwJmX_togFmZDYaceEyzWAYxBPFjqXzn1_w&usqp=CAU`} />
                </Link> */}
                </ul>
                {/* <Carousel
                    className='w-16rem h-13rem absolute bottom-0'
                    showIndicators={false}
                    showNavigators={false}
                    autoplayInterval={4500}
                    containerClassName='w-18rem h-13rem absolute bottom-0'
                    contentClassName='w-18rem h-13rem absolute bottom-0'
                    value={[
                        { src: "youtube" },
                        { src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCltHiUJ3i10mT5E2mTVtOMp_UtfjgqhPONwJmX_togFmZDYaceEyzWAYxBPFjqXzn1_w&usqp=CAU" },
                        { src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTS54Yz-x5D7gB20czA4q784DCZlDCvYqRwg&s" },
                        { src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPy2kFVLPoNlGu15XxF6Cmz78Hx6YyVWKvV_RgjyW-DWiZLjOmDkIPtGITi5qXIogeu54&usqp=CAU" },
                        { src: "https://cdn9.ouedkniss.com/400/medias/announcements/images/Anl7Mj/Z3fk5vFceihCUVkbjkmcmYFl33kZb3RA5B9cqufp.jpg" },

                    ]} numVisible={1} numScroll={1} itemTemplate={productTemplate}
                /> */}
            </div>
        </MenuProvider>
    );
};

export default AppMenu;

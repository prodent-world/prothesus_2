/* eslint-disable @next/next/no-img-element */
'use client';
import { Button } from 'primereact/button';
import { Chart } from 'primereact/chart';
import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import { Menu } from 'primereact/menu';
import { ChangeEvent, HTMLAttributes, ReactNode, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { LayoutContext } from '../../layout/context/layoutcontext';
import { Demo } from '@/types';
import { ChartData, ChartOptions } from 'chart.js';
import useSWR from 'swr';
import { createClient } from '@/utils/supabase/client';
import { AuthSession } from '@supabase/supabase-js';
import { DataView, DataViewPassThroughType } from 'primereact/dataview';
import { useRouter } from 'next/navigation';
import { Card } from 'primereact/card';
import Image from 'next/image';
import Link from 'next/link';
import { InputText } from 'primereact/inputtext';
import { Cases } from '@/types/schema';
import { useAuth } from '@/layout/context/authcontext';

const lineData: ChartData = {
    labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'],
    datasets: [
        {
            label: 'Réglé',
            data: [65, 59, 80, 81, 56, 55, 40],
            fill: false,
            backgroundColor: '#2f4860',
            borderColor: '#2f4860',
            tension: 0.4
        },
        {
            label: 'A régler',
            data: [28, 48, 40, 19, 86, 27, 90],
            fill: false,
            backgroundColor: '#00bb7e',
            borderColor: '#00bb7e',
            tension: 0.4
        }
    ]
};

const Dashboard = () => {
    // const [supaSession, setSupaSession] = useState<AuthSession | null>(null);
    const router = useRouter();

    const supabase = createClient()
    const {user} = useAuth()
    // const [supaSession, setSupaSession] = useState<AuthSession | null>(null);
    const [soldData, setSoldData] = useState<Cases[]>([]);
    const [casesData, setCasesData] = useState<Cases[]>([]);

    const { data, error, isLoading } = useSWR('/dashboard/cases', async () => {
        const { data, error } = await supabase.from("cases").select(
            ` *,
            clinic:clinic_id(name),
            laboratory:laboratory_id(*),            
            odonto:cases_acts(*),
            files:cases_drive_files(*),
            payments:cases_payments(*)
            `
        ).order('created_at', { ascending: false })
        // eslint-disable-next-line no-console
        console.log("cases", data);
        setSoldData(data.filter((cas) => cas.payment_status === "A régler"))
        if (!error)
            return data
        else return []

    }, {});
    const { data: cases_comments_data, mutate, error: cases_comments_error, isLoading: cases_comments_isLoading } = useSWR('/test0/case_comments', async () => {
        const { data, error } = await supabase.from("cases_comments").select(
            `
           *,
            user_info:user(*)
            `
        ).order('created_at', { ascending: false })
            .limit(10)
        // eslint-disable-next-line no-console
        console.log("cases_comments", data);
        if (!error)
            return data
        else return []

    });

    const stepperRef = useRef(null);
    const pieChartRef = useRef<any>(null);
    const [products, setProducts] = useState<Demo.Product[]>([]);

    const menu1 = useRef<Menu>(null);
    const menu2 = useRef<Menu>(null);
    const [lineOptions, setLineOptions] = useState<ChartOptions>({});
    const { layoutConfig } = useContext(LayoutContext);
    const cases_charts = useMemo(() => {
        const array1 = new Array(12).fill(0)
        let indexes = Object.keys(Object.groupBy(data?.filter((cas) => cas.payment_status === 'Réglé') || [], (cas) => parseInt(cas.created_at.split('-')[1])))
        console.log(indexes)
        for (let i = 0; i < indexes.length; i++)array1[parseInt(indexes[i]) - 1] = (Object.groupBy(data?.filter((cas) => cas.payment_status === 'Réglé') || [], (cas) => parseInt(cas.created_at.split('-')[1]))[indexes[i]])?.length || 0;
        const array2 = new Array(12).fill(0)
        indexes = Object.keys(Object.groupBy(data?.filter((cas) => cas.payment_status === 'A régler') || [], (cas) => parseInt(cas.created_at.split('-')[1])))
        console.log(indexes)
        for (let i = 0; i < indexes.length; i++)array2[parseInt(indexes[i]) - 1] = (Object.groupBy(data?.filter((cas) => cas.payment_status === 'A régler') || [], (cas) => parseInt(cas.created_at.split('-')[1]))[indexes[i]])?.length || 0;
        return {
            labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'],
            datasets: [
                {
                    label: 'Réglé',
                    data: array1,
                    fill: true,
                    backgroundColor: '#00bb7e',
                    borderColor: '#00bb7e',
                    tension: 0.4
                },
                {
                    label: 'A régler',
                    data: array2,
                    fill: false,
                    backgroundColor: '#ff4860',
                    borderColor: '#ff4860',
                    tension: 0.4
                }
            ]
        }
    }, [data])
    function stringToColorCode(str) {
        var color_codes = {};

        return (str in color_codes) ? color_codes[str] : (color_codes[str] = '#' + ('000000' + (Math.random() * 0xFFFFFF << 0).toString(16)).slice(-6));
    }
    const cases_charts2 = useMemo(() => {
        const obj = user?.app_metadata.role === "super-prothesiste" || user?.app_metadata.role === "prothesiste" ? Object.groupBy(data ?? [], (cas) => cas.clinic.name) : Object.groupBy(data ?? [], (cas) => cas.laboratory.name)

        // const array1 = new Array(12).fill(0)
        // let indexes = Object.keys(Object.groupBy(data?.filter((cas) => cas.payment_status === 'Réglé') || [], (cas) => parseInt(cas.created_at.split('-')[1])))
        // console.log(indexes)
        // for (let i = 0; i < indexes.length; i++)array1[parseInt(indexes[i]) - 1] = (Object.groupBy(data?.filter((cas) => cas.payment_status === 'Réglé') || [], (cas) => parseInt(cas.created_at.split('-')[1]))[indexes[i]])?.length || 0;
        // const array2 = new Array(12).fill(0)
        // indexes = Object.keys(Object.groupBy(data?.filter((cas) => cas.payment_status === 'A régler') || [], (cas) => parseInt(cas.created_at.split('-')[1])))
        // console.log(indexes)
        // for (let i = 0; i < indexes.length; i++)array2[parseInt(indexes[i]) - 1] = (Object.groupBy(data?.filter((cas) => cas.payment_status === 'A régler') || [], (cas) => parseInt(cas.created_at.split('-')[1]))[indexes[i]])?.length || 0;
        return {
            labels: Object.keys(obj),
            datasets: [
                {

                    data: Object.keys(obj).map((o) => obj[o]?.length),
                    fill: true,
                    backgroundColor: Object.keys(obj).map((o) => stringToColorCode(obj[o])),
                },
            ],
        }
    }, [data])
    const applyLightTheme = () => {
        const lineOptions: ChartOptions = {
            plugins: {
                legend: {
                    labels: {
                        color: '#495057'
                    }
                }
            },
            scales: {
                x: {
                    ticks: {
                        color: '#495057'
                    },
                    grid: {
                        color: '#ebedef'
                    }
                },
                y: {
                    ticks: {
                        color: '#495057'
                    },
                    grid: {
                        color: '#ebedef'
                    }
                }
            }
        };

        setLineOptions(lineOptions);
    };

    const applyDarkTheme = () => {
        const lineOptions = {
            plugins: {
                legend: {
                    labels: {
                        color: '#ebedef'
                    }
                }
            },
            scales: {
                x: {
                    ticks: {
                        color: '#ebedef'
                    },
                    grid: {
                        color: 'rgba(160, 167, 181, .3)'
                    }
                },
                y: {
                    ticks: {
                        color: '#ebedef'
                    },
                    grid: {
                        color: 'rgba(160, 167, 181, .3)'
                    }
                }
            }
        };

        setLineOptions(lineOptions);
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
    // useEffect(() => {
    //     const getSession = async () => {
    //         const { data, error } = await supabase.auth.getSession()
    //         if (data.session) {
    //             setSupaSession(data.session)
    //             console.log("~~~~~~~~~~~~~~~~~~~~~~~~~@@@@@@@@", data.session)
    //         }
    //     }
    //     getSession()
    // }, [supabase])
    useEffect(() => {
    }, []);
    useEffect(() => {
        if (layoutConfig.colorScheme === 'light') {
            applyLightTheme();
        } else {
            applyDarkTheme();
        }
    }, [layoutConfig?.colorScheme]);

    const formatCurrency = (value: number) => {
        return value?.toLocaleString('fr-DZ', {
            style: 'currency',
            currency: 'DZD'
        });
    };
    function itemTemplate(cas: any, layout: 'grid' | 'list' | (string & Record<string, unknown>)): ReactNode {
        return (
            <Link href={`/app/cases/${cas.id}`} prefetch>
                <Card
                    className="md:w-12rem md:h-11rem"
                    title={`Cas n° ${cas.id}`}
                    subTitle={
                        <div className="flex flex-row gap-1 mt-1 md:mb-0 text-600 text-sm align-items-center text-overflow-ellipsis	white-space-nowrap	">
                            <i className={`pi ${user?.app_metadata.role === "super-prothesiste" || user?.app_metadata.role === "prothesiste" ? 'pi-building' : 'pi-user'} text-blue-500 `} />{user?.app_metadata.role === "super-prothesiste" || user?.app_metadata.role === "prothesiste" ? `${cas.clinic.name}` : `${cas.last_name_patient} ${cas.first_name_patient}`}
                        </div>
                    }
                >
                    <div className="mt-1 md:mt-0 flex flex-column gap-1 align-items-center ">
                        <div className="surface-300 border-round overflow-hidden w-full" style={{ height: '8px' }}>
                            <div className={`${getCaseProgress(cas.status).color} h-full`} style={{ width: getCaseProgress(cas.status).progress }} />
                        </div>
                        <span className="text-orange-500 ml-3 font-medium">{getCaseProgress(cas.status).progress}</span>
                    </div>
                </Card>
            </Link>
        )
    }
    function itemTemplateSold(cas: any, layout: 'grid' | 'list' | (string & Record<string, unknown>)): ReactNode {
        console.log(cas)
        const obj = user?.app_metadata.role === "super-prothesiste" || user?.app_metadata.role === "prothesiste" ? Object.groupBy(data?.filter((cas) => cas.payment_status === "A régler"), (cas) => cas.clinic.name) : Object.groupBy(data?.filter((cas) => cas.payment_status === "A régler"), (cas) => cas.laboratory.name)
        return (
            <Link href={user?.app_metadata.role === "super-prothesiste" || user?.app_metadata.role === "prothesiste" ? `/app/cases/?search=${cas}` : `/app/cases/?search=${cas}`}>
                <Card
                className="md:w-12rem md:h-11rem"
                    title={<div className="text-lg" ><i className="pi pi-building text-blue-500 text-xl" />{` ${cas}`}</div>}
                    subTitle={<span className="text-600 font-medium mr-2 mb-1 md:mb-0"><i className="pi pi-briefcase text-blue-500 text-xl" />{'  #'}{obj[cas]?.length}{'  CAS'}</span>}
                >
                    <div className="mt-1 md:mt-0 text-600 flex flex-row gap-1">
                        <i className="pi pi-money-bill text-blue-500 text-xl" />
                        <span className="text-orange-500 ml-1 font-medium">{formatCurrency(obj[cas].reduce((accumulator, currentValue) => accumulator + currentValue.payment_price, 0,))}</span>
                        </div>
                </Card>
            </Link>
        )
    }
    function itemTemplateLastComment(comment: any, layout: 'grid' | (string & Record<string, unknown>) | 'list'): ReactNode {
        return <div className="flex flex-row align-items-start py-2 border-bottom-1 surface-border col-12">
            <div className="w-3rem h-3rem flex align-items-center justify-content-center bg-blue-100 border-circle mr-3 flex-shrink-0">
                {/* <i className="pi pi-dollar text-xl text-blue-500" /> */}
                {comment.case_id}
            </div>
            <div className="flex flex-column  align-items-start">

                <span className="text-900 line-height-3">
                    <b>{comment.user_info?.last_name} {comment.user_info?.first_name}</b>
                    <span className="text-700">
                        {' '}
                        a ajouter un commentaire au cas
                        {/* <span className="text-blue-500">79$</span> */}
                    </span>

                </span>
                <small>{comment.comment}</small>
                <small>{new Date(comment.created_at).toLocaleString('fr')}</small>
            </div>

        </div>
    }

    if (isLoading) return <div>loading....</div>
    function onSoldFilterChange(event: ChangeEvent<HTMLInputElement>): void {
        const _soldData = soldData
        if (event.target.value !== '')
            setSoldData(_soldData.filter((case_: Cases) => case_.clinic.name.toLowerCase().includes(event.target.value)))
        else setSoldData(data?.filter((cas) => cas.payment_status === "A régler"))
    }

    return (<div className="grid">
        <div className="col-12 lg:col-6 xl:col-3">
            <div className="card mb-0">
                <Link href={'/app/cases/progress_cases'}>
                    <div className="flex justify-content-between mb-3">
                        <div>
                            <span className="block text-500 font-medium mb-3">Cas en Cours</span>
                            <div className="text-900 font-medium text-xl">{data?.filter((cas) => cas.status === 'En cours').length}</div>
                        </div>
                        <div className="flex align-items-center justify-content-center bg-blue-100 border-round" style={{ width: '2.5rem', height: '2.5rem' }}>
                            <i className="pi pi-briefcase text-blue-500 text-xl" />
                        </div>
                    </div>
                </Link>
                {/* <span className="text-green-500 font-medium">24 new </span>
                <span className="text-500">since last visit</span> */}
            </div>
        </div>
        <div className="col-12 lg:col-6 xl:col-3">
            <div className="card mb-0">
                <Link href={'/app/cases/new_cases'}>
                    <div className="flex justify-content-between mb-3">
                        <div>
                            <span className="block text-500 font-medium mb-3">Nouveau Cas</span>
                            <div className="text-900 font-medium text-xl">{data?.filter((cas) => cas.status === 'Nouveau').length}</div>
                        </div>
                        <div className="flex align-items-center justify-content-center bg-blue-100 border-round" style={{ width: '2.5rem', height: '2.5rem' }}>
                            <i className="pi pi-briefcase text-blue-500 text-xl" />
                        </div>
                    </div>
                </Link>
                {/* <span className="text-green-500 font-medium">24 new </span>
                <span className="text-500">since last visit</span> */}
            </div>
        </div>
        <div className="col-12 lg:col-6 xl:col-3">
            <div className="card mb-0">
                <Link href={`${user?.app_metadata.role === "super-prothesiste" || user?.app_metadata.role === "prothesiste" ? '/app/clinics' : '/app/labs'}`}>
                    <div className="flex justify-content-between mb-3">
                        <div>
                            <span className="block text-500 font-medium mb-3">{user?.app_metadata.role === "super-prothesiste" || user?.app_metadata.role === "prothesiste" ? 'Cliniques' : 'Laboratoires'}</span>
                            <div className="text-900 font-medium text-xl">{user?.app_metadata.role === "super-prothesiste" || user?.app_metadata.role === "prothesiste" ? 4 : 3}</div>
                        </div>
                        <div className="flex align-items-center justify-content-center bg-cyan-100 border-round" style={{ width: '2.5rem', height: '2.5rem' }}>
                            <i className={`pi pi-fw ${user?.app_metadata.role === "super-prothesiste" || user?.app_metadata.role === "prothesiste" ? 'pi-building' : 'pi-users'} text-cyan-500 text-xl`} />
                        </div>
                    </div>
                </Link>
                {/* <span className="text-green-500 font-medium">520 </span>
                <span className="text-500">newly registered</span> */}
            </div>
        </div>
        <div className="col-12 lg:col-6 xl:col-3">
            <div className="card mb-0">
                <div className="flex justify-content-between mb-3 cursor-pointer" onClick={(e) => console.log(e)}>
                    <div>
                        <span className="block text-500 font-medium mb-3">Commentaires</span>
                        <div className="text-900 font-medium text-xl">{cases_comments_data?.length} Non lus</div>
                    </div>
                    <div className="flex align-items-center justify-content-center bg-purple-100 border-round" style={{ width: '2.5rem', height: '2.5rem' }}>
                        <i className="pi pi-comment text-purple-500 text-xl" />
                    </div>
                </div>
                {/* <span className="text-green-500 font-medium">85 </span>
                <span className="text-500">responded</span> */}
            </div>
        </div>
        <div className="col-12 xl:col-6">
            <div className="card">
                <div className="flex justify-content-between align-items-center mb-5">
                    <h5>Etat des cas</h5>
                    <div>
                        <Button type="button" icon="pi pi-ellipsis-v" rounded text className="p-button-plain" onClick={(event) => menu1.current?.toggle(event)} />
                        <Menu
                            ref={menu1}
                            popup
                            model={[
                                { label: 'Add New', icon: 'pi pi-fw pi-plus' },
                                { label: 'Remove', icon: 'pi pi-fw pi-minus' }
                            ]}
                        />
                    </div>
                </div>
                <DataView pt={{
                    grid: ({ state }) => ({
                        style: {
                            gridGap: '10px'
                        }
                    })
                }} paginator rows={3} className='w-full' value={data?.slice(0, 100)} itemTemplate={itemTemplate}></DataView>
            </div>
            {/* Chart */}
            <div className="card h-32rem">
                <h5>Nombre total des cas</h5>
                <Chart type="bar" className='h-full'data={cases_charts} options={lineOptions} />
            </div>
        </div>
        <div className="col-12 xl:col-6">
            <div className="card">
                <div className="flex justify-content-between align-items-center justify-items-center  mb-5">
                    <h5>Solde ({soldData.length} CAS à rélger)</h5>
                    <div>
                        <InputText placeholder='Filtrer par Cabinet/Clinique' onChange={onSoldFilterChange} />
                    </div>
                </div>
                <DataView
                    pt={{
                        grid: (options: DataViewPassThroughType<HTMLAttributes<HTMLDivElement>>) => ({
                            style: {
                                gridGap: '10px'
                            }
                        })
                    }}
                    paginator rows={3} className='w-full' value={Object.keys(Object.groupBy(soldData, (cas) => user?.app_metadata.role === "super-prothesiste" ? cas.clinic.name : cas.laboratory.name))} itemTemplate={itemTemplateSold}></DataView>
            </div>
            <div className="card flex justify-content-center  align-items-center h-32rem">
                <Chart ref={pieChartRef} height='29rem' type="doughnut" data={cases_charts2} options={{
                    cutout: '60%',
                    onClick: (e, el) => {
                        console.log("chart", e, el)
                        router.push(`/app/cases?search=${e.chart.data.labels[el[0].index]}`)
                    }
                }} className="w-full md:w-30rem" />
            </div>

        </div>
        <div className="col-12 xl:col-12">
            <div className="card ">
                <div className="flex align-items-center justify-content-between mb-4">
                    <h5>Derniers Commentaires</h5>
                    <div>
                        <Button type="button" icon="pi pi-ellipsis-v" rounded text className="p-button-plain" onClick={(event) => menu2.current?.toggle(event)} />
                        <Menu
                            ref={menu2}
                            popup
                            model={[
                                { label: 'Add New', icon: 'pi pi-fw pi-plus' },
                                { label: 'Remove', icon: 'pi pi-fw pi-minus' }
                            ]}
                        />
                    </div>
                </div>
                {/* <span className="block text-600 font-medium mb-3">TODAY</span> */}
                <DataView paginator rows={10} layout={'list'} className='w-full' value={cases_comments_data} itemTemplate={itemTemplateLastComment}>
                </DataView>
            </div>
        </div>
    </div>)
};

export default Dashboard;


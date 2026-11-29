import { useRef, useEffect, useState } from 'react';
import { ContextMenu } from 'primereact/contextmenu';
import { Stack } from '@mui/material';
import { MenuItem, MenuItemCommandEvent } from 'primereact/menuitem';
import { Image } from 'primereact/image';
import useSWR from 'swr';
import { createClient } from '@/utils/supabase/client';
import { confirmPopup } from 'primereact/confirmpopup';
import useLocalStorage from '@/utils/hooks/useLocalStorage';
import { Button } from 'primereact/button';
import { SpeedDial } from 'primereact/speeddial';


//TODO make available via props
interface ToothAct {
    act: string;
    price: number;
    act_id: number;
    ngraph: number;
    case_id: number;
    tooth_id: number;
    created_at: string;
}
interface ListItem {
    label: string;
    items: ListItem[] | null;
}
const OdontoGraph = (props: any) => {
    const supabase = createClient();
    //TODO make available via props : toothsImagesHostPath
    const { read_only, data, onChange, rowToothHover, odonto_case, toothsImagesHostPath, ...rest } = props
    const [odontoImagesLS, setOdontoImagesLS] = useLocalStorage('odonto_images', {})

    const tooth_seed = [18, 17, 16, 15, 14, 13, 12, 11]
    let isInsert = false
    const cm1 = useRef<ContextMenu | null>(null);
    const tooths = [[...tooth_seed, ...Array.from(tooth_seed, x => x + 10).reverse()],
    [...Array.from(tooth_seed, x => x + 30), ...Array.from(tooth_seed, x => x + 20).reverse()]]
    const tooths_images_sources = [Array.from(tooths[0]!, x => odontoImagesLS[`${x}_13.jpg`]), Array.from(tooths[1]!, x => odontoImagesLS[`${x}_13.jpg`])]
    // const tooths_images_sources = [Array.from(tooths[0]!, x => `https://clfksdrdwporqkvjweas.supabase.co/storage/v1/object/public/tooths/${x}_13.jpg`), Array.from(tooths[1]!, x => `https://clfksdrdwporqkvjweas.supabase.co/storage/v1/object/public/tooths/${x}_13.jpg`)]
    const tooths_upper_refs = useRef<HTMLImageElement[]>([]);
    const [tooths_upper_refs_select, setUpperSelectedTeeths] = useState<boolean[]>(new Array(tooths[0]?.length).fill(false));
    const tooths_lower_refs = useRef<HTMLImageElement[]>([]);
    const [tooths_lower_refs_select, setLowerSelectedTeeths] = useState<boolean[]>(new Array(tooths[1]?.length).fill(false));
    const [tooth, setTooth] = useState(0);
    const [toothSelectionBtn, setToothSelectionBtn] = useState(false);
    // const [items, setItems] = useState<MenuItem[]>([]);
    const [toothActs, setToothActs] = useState<ToothAct[]>([]);
    const [items, setItems] = useState<ListItem[]>([]);

    const [timeLine, setTimeLine] = useState(0);
    const [toothsSrcs, setToothsSrcs] = useState(tooths_images_sources);
    //TODO make available via props


    const { data: odontoGraphData, error: odontoGrapherror, isLoading: isLoadingodontoGraphData } = useSWR('/test00/odontograph', async () => {
        const { data, error } = await supabase.from("acts_duplicate").select(`*`)//.eq("cases_acts_prices.laboratory_id",1) //ngraph,act_id,tooth_id,act,price:cases_acts_prices!inner(laboratory_id,price,materiaux)
        // eslint-disable-next-line no-console
        console.log("odontoGraphData", data);
        if (!error)
            return data
        else return []
    });
    const { data: odontoPricesData, error: odontoPriceserror, isLoading: odontoPricesIsLoading } = useSWR('/test00/odontograph_prices', async () => {
        const { data, error } = await supabase.from("cases_acts_prices").select(`*,act:act_id(act_id,tooth_id,act)`).eq('laboratory_id', odonto_case.laboratory_id)//.eq("cases_acts_prices.laboratory_id",1) //ngraph,act_id,tooth_id,act,price:cases_acts_prices!inner(laboratory_id,price,materiaux)
        // eslint-disable-next-line no-console
        console.log("odontoPricesData", data);
        if (!error)
            return data
        else return []
    });
    const { data: configs_data, error: configs_error, isLoading: configs_isLoading } = useSWR('/test0/configs', async () => {
        const { data, error } = await supabase.from("configs").select(
            `
           *
            `
        )
        // eslint-disable-next-line no-console
        console.log("configs", data);
        if (!error)
            return data
        else return []

    });
    //TODO make available via props
    // let items: MenuItem[] = Object.entries(Object.groupBy(odontoGraphData ,act => act.act)).map((key,val, index) => {
    //     console.log(key,val,index)
    //     return {
    //         label: key,
    //         icon: 'pi pi-plus',
    //         items: [
    //             {
    //                 label: 'Matériaux',
    //                 items: [{
    //                     label: 'M1', items: [
    //                         {
    //                             label: 'Teines',
    //                             items: [
    //                                 {
    //                                     label: 'A1', command: () => {
    //                                         isInsert = true
    //                                         if (toothSelectionBtn) {
    //                                             tooths_upper_refs_select.map((val_, idx) => {
    //                                                 if (val_) { handleTooth(tooths[0][idx], val.act_id, "M1", "A1"); console.log(tooths[0][idx]) }

    //                                             })
    //                                             tooths_lower_refs_select.map((val_, idx) => {
    //                                                 if (val_) { handleTooth(tooths[1][idx], val.act_id, "M1", "A1"); console.log(tooths[1][idx]) }

    //                                             })
    //                                             setToothSelectionBtn(false)
    //                                         }
    //                                         else handleTooth(tooth, val.soin_id, "M1", "A1")
    //                                     },
    //                                 },
    //                                 {
    //                                     label: 'A2', command: () => {
    //                                         isInsert = true
    //                                         handleTooth(tooth, val.soin_id, "M1", "A2")
    //                                     },
    //                                 }
    //                             ]
    //                         }
    //                     ]
    //                 }
    //                 ]
    //             },
    //         ]
    //     }
    // })

    // function to handle tooth changes
    const handleTooth = (tooth_id: number, act_id: number, materiaux = "", teinte = "") => {
        const newtoothsSrcs = toothsSrcs;
        console.log("handleTooth,inserting", isInsert)
        console.log("handleTooth,inserting", tooth_id, act_id,)
        if (isInsert) {
            console.log("data.filter((act)=> act.tooth_id === tooth)", data.filter((act: ToothAct) => act.tooth_id === tooth_id))
            if (data.filter((act: ToothAct) => act.tooth_id === tooth_id).length > 0)
                confirmPopup({
                    target: tooths_upper_refs.current[tooths[0]!.indexOf(tooth_id)],
                    message: 'Que voulez vous faire',
                    acceptLabel: 'Ecraser',
                    rejectLabel: 'Garder',
                    closeOnEscape: true,
                    // dismissable : true,
                    // defaultFocus : 'reject',
                    icon: 'pi pi-exclamation-triangle',
                    accept: () => {
                        if (tooths[0]!.includes(tooth_id)) {
                            // console.log('UPPER', tooth_id)
                            newtoothsSrcs[0]![tooths[0]!.indexOf(tooth_id)] = odontoImagesLS[`${tooth_id}_${act_id}.jpg`]
                            tooths_upper_refs.current[tooths[0]!.indexOf(tooth_id)]!.src = odontoImagesLS[`${tooth_id}_${act_id}.jpg`]
                            if (tooths_upper_refs_select[tooths[0]!.indexOf(tooth_id)])
                                tooths_upper_refs.current[tooths[0]!.indexOf(tooth_id)]!.classList.toggle('tooth_selected')
                            setToothsSrcs(newtoothsSrcs)
                        }
                        if (tooths[1]!.includes(tooth_id)) {
                            // console.log('LOWER', tooth_id)
                            newtoothsSrcs[1]![tooths[1]!.indexOf(tooth_id)] = odontoImagesLS[`${tooth_id}_${act_id}.jpg`]
                            tooths_lower_refs.current[tooths[1]!.indexOf(tooth_id)]!.src = odontoImagesLS[`${tooth_id}_${act_id}.jpg`]
                            if (tooths_lower_refs_select[tooths[1]!.indexOf(tooth_id)])
                                tooths_lower_refs.current[tooths[1]!.indexOf(tooth_id)]!.classList.toggle('tooth_selected')
                            setToothsSrcs(newtoothsSrcs)
                        }
                        let act_price_lab = odontoPricesData?.find((act_lab) => act_lab.laboratory_id === odonto_case.laboratory_id && act_lab.act.tooth_id === tooth_id && act_lab.materiaux === materiaux && act_lab.act.act_id === act_id)?.price || 0; const act = {
                            "act": odontoGraphData?.filter((graph) => graph.act_id === act_id && graph.tooth_id === tooth_id)[0]?.act,
                            "price": act_price_lab,
                            "act_id": act_id,
                            "ngraph": odontoGraphData?.filter((graph) => graph.act_id === act_id && graph.tooth_id === tooth_id)[0]?.ngraph || 0,
                            "case_id": 6,
                            "tooth_id": tooth_id,
                            "details": {
                                teinte: teinte,
                                materiaux: materiaux
                            },

                            "created_at": new Date().toISOString(),
                            "created_by": null,
                        }
                        // TODO rework this
                        let data_ = [...data.filter((act_: ToothAct) => act_.tooth_id !== tooth_id), ...[act]]
                        onChange(data_)
                    },
                    reject: () => { }
                });
            else {
                if (tooths[0]!.includes(tooth_id)) {
                    // console.log('UPPER', tooth_id)
                    newtoothsSrcs[0]![tooths[0]!.indexOf(tooth_id)] = odontoImagesLS[`${tooth_id}_${act_id}.jpg`]
                    tooths_upper_refs.current[tooths[0]!.indexOf(tooth_id)]!.src = odontoImagesLS[`${tooth_id}_${act_id}.jpg`]
                    // newtoothsSrcs[0]![tooths[0]!.indexOf(tooth_id)] = `https://clfksdrdwporqkvjweas.supabase.co/storage/v1/object/public/tooths/${tooth_id}_${act_id}.jpg`
                    // tooths_upper_refs.current[tooths[0]!.indexOf(tooth_id)]!.src = `https://clfksdrdwporqkvjweas.supabase.co/storage/v1/object/public/tooths/${tooth_id}_${act_id}.jpg`
                    if (tooths_upper_refs_select[tooths[0]!.indexOf(tooth_id)])
                        tooths_upper_refs.current[tooths[0]!.indexOf(tooth_id)]!.classList.toggle('tooth_selected')
                    setToothsSrcs(newtoothsSrcs)
                }
                if (tooths[1]!.includes(tooth_id)) {
                    // console.log('LOWER', tooth_id)
                    newtoothsSrcs[1]![tooths[1]!.indexOf(tooth_id)] = odontoImagesLS[`${tooth_id}_${act_id}.jpg`]
                    tooths_lower_refs.current[tooths[1]!.indexOf(tooth_id)]!.src = odontoImagesLS[`${tooth_id}_${act_id}.jpg`]
                    if (tooths_lower_refs_select[tooths[1]!.indexOf(tooth_id)])
                        tooths_lower_refs.current[tooths[1]!.indexOf(tooth_id)]!.classList.toggle('tooth_selected')
                    setToothsSrcs(newtoothsSrcs)
                }
                let act_price_lab = odontoPricesData?.find((act_lab) => act_lab.laboratory_id === odonto_case.laboratory_id && act_lab.act.tooth_id === tooth_id && act_lab.materiaux === materiaux && act_lab.act.act_id === act_id)?.price || 0;
                console.log('TARIFFFFFFFFFFFFFFFFFFFF', act_price_lab, odontoGraphData?.filter((graph) => graph.act_id === act_id && graph.tooth_id === tooth_id)[0]?.act)
                const act = {
                    "act": odontoGraphData?.filter((graph) => graph.act_id === act_id && graph.tooth_id === tooth_id)[0]?.act,
                    "price": act_price_lab,
                    "act_id": act_id,
                    "ngraph": odontoGraphData?.filter((graph) => graph.act_id === act_id && graph.tooth_id === tooth_id)[0]?.ngraph || 0,
                    "case_id": 6,
                    "tooth_id": tooth_id,
                    "details": {
                        teinte: teinte,
                        materiaux: materiaux
                    },
                    "created_at": new Date().toISOString(),
                    "created_by": null,
                }
                const data_ = data.map((act_) => { if (act_.tooth_id === act.tooth_id && act_.act.act_id == act_id) return act; else return act_ })
                let dator = [...data, ...[act]];
                onChange(dator)
                // onChange([...data, act])
            }
            isInsert = false
            setTooth(0)
        }
        else {
            if (tooths[0]!.includes(tooth_id)) {
                // console.log('UPPER', tooth_id)
                newtoothsSrcs[0]![tooths[0]!.indexOf(tooth_id)] = odontoImagesLS[`${tooth_id}_${act_id}.jpg`]
                tooths_upper_refs.current[tooths[0]!.indexOf(tooth_id)]!.src = odontoImagesLS[`${tooth_id}_${act_id}.jpg`]
                setToothsSrcs(newtoothsSrcs)
            }
            if (tooths[1]!.includes(tooth_id)) {
                // console.log('LOWER', tooth_id)
                newtoothsSrcs[1]![tooths[1]!.indexOf(tooth_id)] = odontoImagesLS[`${tooth_id}_${act_id}.jpg`]
                tooths_lower_refs.current[tooths[1]!.indexOf(tooth_id)]!.src = odontoImagesLS[`${tooth_id}_${act_id}.jpg`]
            }
        }
    }
    const handleTeeth = (teeth: number[], act_id: number, materiaux = "", teinte = "") => {
        console.log("Bulk acts intsert", teeth, act_id)
        const newtoothsSrcs = toothsSrcs;
        let acts_to_insert = []
        let tooth_to_insert = []
        if (isInsert) {
            for (let i = 0; i < teeth.length; i++) {
                //If already exists , keep or overwrite
                if (data.filter((act: ToothAct) => act.tooth_id === teeth[i]).length > 0) {
                    confirmPopup({
                        target: tooths_upper_refs.current[tooths[0]!.indexOf(teeth[i])],
                        message: 'Que voulez vous faire',
                        acceptLabel: 'Ecraser',
                        rejectLabel: 'Garder',
                        closeOnEscape: true,
                        // dismissable : true,
                        // defaultFocus : 'reject',
                        icon: 'pi pi-exclamation-triangle',
                        accept: () => {
                            tooth_to_insert.push(teeth[i])
                            if (tooths[0]!.includes(teeth[i])) {
                                // console.log('UPPER', tooth_id)
                                newtoothsSrcs[0]![tooths[0]!.indexOf(teeth[i])] = odontoImagesLS[`${teeth[i]}_${act_id}.jpg`]
                                tooths_upper_refs.current[tooths[0]!.indexOf(teeth[i])]!.src = odontoImagesLS[`${teeth[i]}_${act_id}.jpg`]
                                if (tooths_upper_refs_select[tooths[0]!.indexOf(teeth[i])])
                                    tooths_upper_refs.current[tooths[0]!.indexOf(teeth[i])]!.classList.toggle('tooth_selected')
                                setToothsSrcs(newtoothsSrcs)
                            }
                            if (tooths[1]!.includes(teeth[i])) {
                                // console.log('LOWER', tooth_id)
                                newtoothsSrcs[1]![tooths[1]!.indexOf(teeth[i])] = odontoImagesLS[`${teeth[i]}_${act_id}.jpg`]
                                tooths_lower_refs.current[tooths[1]!.indexOf(teeth[i])]!.src = odontoImagesLS[`${teeth[i]}_${act_id}.jpg`]
                                if (tooths_lower_refs_select[tooths[1]!.indexOf(teeth[i])])
                                    tooths_lower_refs.current[tooths[1]!.indexOf(teeth[i])]!.classList.toggle('tooth_selected')
                                setToothsSrcs(newtoothsSrcs)
                            }
                            let act_price_lab = odontoPricesData?.find((act_lab) => act_lab.laboratory_id === odonto_case.laboratory_id && act_lab.act.tooth_id === teeth[i] && act_lab.materiaux === materiaux && act_lab.act.act_id === act_id)?.price || 0;
                            const act = {
                                "act": odontoGraphData?.filter((graph) => graph.act_id === act_id && graph.tooth_id === teeth[i])[0]?.act,
                                "price": act_price_lab,
                                "act_id": act_id,
                                "ngraph": odontoGraphData?.filter((graph) => graph.act_id === act_id && graph.tooth_id === teeth[i])[0]?.ngraph || 0,
                                "case_id": 6,
                                "tooth_id": teeth[i],
                                "details": {
                                    teinte: teinte,
                                    materiaux: materiaux
                                },
                                "created_at": new Date().toISOString(),
                                "created_by": null,
                            }
                            // TODO rework this
                            acts_to_insert.push(act)
                            let data_ = [...data.filter((act_: ToothAct) => act_.tooth_id !== teeth[i]), ...[act]]
                            // onChange(data_)
                        },
                        reject: () => { }
                    });
                }
                //New insert
                else {
                    if (tooths[0]!.includes(teeth[i])) {
                        // console.log('UPPER', tooth_id)
                        newtoothsSrcs[0]![tooths[0]!.indexOf(teeth[i])] = odontoImagesLS[`${teeth[i]}_${act_id}.jpg`]
                        tooths_upper_refs.current[tooths[0]!.indexOf(teeth[i])]!.src = odontoImagesLS[`${teeth[i]}_${act_id}.jpg`]
                        // newtoothsSrcs[0]![tooths[0]!.indexOf(tooth_id)] = `https://clfksdrdwporqkvjweas.supabase.co/storage/v1/object/public/tooths/${tooth_id}_${act_id}.jpg`
                        // tooths_upper_refs.current[tooths[0]!.indexOf(tooth_id)]!.src = `https://clfksdrdwporqkvjweas.supabase.co/storage/v1/object/public/tooths/${tooth_id}_${act_id}.jpg`
                        if (tooths_upper_refs_select[tooths[0]!.indexOf(teeth[i])])
                            tooths_upper_refs.current[tooths[0]!.indexOf(teeth[i])]!.classList.toggle('tooth_selected')
                        setToothsSrcs(newtoothsSrcs)
                    }
                    if (tooths[1]!.includes(teeth[i])) {
                        // console.log('LOWER', tooth_id)
                        newtoothsSrcs[1]![tooths[1]!.indexOf(teeth[i])] = odontoImagesLS[`${teeth[i]}_${act_id}.jpg`]
                        tooths_lower_refs.current[tooths[1]!.indexOf(teeth[i])]!.src = odontoImagesLS[`${teeth[i]}_${act_id}.jpg`]
                        if (tooths_lower_refs_select[tooths[1]!.indexOf(teeth[i])])
                            tooths_lower_refs.current[tooths[1]!.indexOf(teeth[i])]!.classList.toggle('tooth_selected')
                        setToothsSrcs(newtoothsSrcs)
                    }
                    let act_price_lab = odontoPricesData?.find((act_lab) => act_lab.laboratory_id === odonto_case.laboratory_id && act_lab.act.tooth_id === teeth[i] && act_lab.materiaux === materiaux && act_lab.act.act_id === act_id)?.price || 0;
                    console.log('TARIFFFFFFFFFFFFFFFFFFFF', act_price_lab, odontoGraphData?.filter((graph) => graph.act_id === act_id && graph.tooth_id === teeth[i])[0]?.act)
                    const act = {
                        "act": odontoGraphData?.filter((graph) => graph.act_id === act_id && graph.tooth_id === teeth[i])[0]?.act,
                        "price": act_price_lab,
                        "act_id": act_id,
                        "ngraph": odontoGraphData?.filter((graph) => graph.act_id === act_id && graph.tooth_id === teeth[i])[0]?.ngraph || 0,
                        "case_id": 6,
                        "tooth_id": teeth[i],
                        "details": {
                            teinte: teinte,
                            materiaux: materiaux
                        },
                        "created_at": new Date().toISOString(),
                        "created_by": null,
                    }
                    acts_to_insert.push(act)
                    let dator = [...data, ...[act]];
                    // onChange(dator)
                    // onChange([...data, act])
                }
            }
            let dator = [...data.filter((act) => !tooth_to_insert.includes[act.tooth_id]), ...[...acts_to_insert]];
            onChange(dator)
            isInsert = false
            //__setToothSelectionBtn(false)
            setUpperSelectedTeeths(new Array(tooths[0]?.length).fill(false));
            setLowerSelectedTeeths(new Array(tooths[0]?.length).fill(false));

        }
    }
    const mouseEventOf = (eventType) => (element, x, y) => {
        const rect = element?.getBoundingClientRect()

        const event = new MouseEvent(eventType, {
            view: window,
            bubbles: true,
            cancelable: true,
            clientX: rect?.left || 0 + x,
            clientY: rect?.top || 0 + y,
        })
        element?.dispatchEvent(event)
    }
    function hoverOnElement(element, x, y) {
        mouseEventOf('mousemove')(element, x, y)
        mouseEventOf('mouseover')(element, x, y)
        mouseEventOf('mouseover')(element, x, y)
    }
    ///////////////////////////////////////////////////////////////////////////
    useEffect(() => {
        // console.log('MMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMM', tooths_upper_refs.current[tooths[0]!.indexOf(rowToothHover)])
        const toothEl = tooths_upper_refs.current[tooths[0]!.indexOf(rowToothHover)]
        toothEl?.focus()
    }, [rowToothHover])

    useEffect(() => {
        if (!isLoadingodontoGraphData) {
            setItems(
                Object.keys(Object.groupBy(odontoGraphData, act => act.act)).map((key, val, index) => {
                    console.log(key, val, index)
                    return {
                        label: key,
                        icon: 'pi pi-plus',
                        items: [
                            {
                                label: 'Matériaux',
                                items: configs_data?.find((cfg) => cfg.name === "materials")?.config.map((material) => {
                                    return {
                                        label: `${material}\n${odontoPricesData?.find((act) => act.act.tooth_id === tooth && act.act.act === key && act.materiaux === material)?.price ?? 0}`,
                                        items: [
                                            {
                                                label: 'Teines',
                                                items: configs_data?.find((cfg) => cfg.name === "tints")?.config.map((tint) => {
                                                    return {
                                                        label: tint.code, command: () => {
                                                            isInsert = true
                                                            const uppers = tooths_upper_refs_select.map((val_, idx) => val_ ? tooths[0][idx] : -1).filter((v) => v !== -1)
                                                            const lowers = tooths_lower_refs_select.map((val_, idx) => val_ ? tooths[1][idx] : -1).filter((v) => v !== -1)
                                                            console.log("MMMMMMMMMMMENNNNNUUUUUUUUUUUUUUUUUU", toothSelectionBtn, [...uppers, ...lowers])
                                                            if (tooths_upper_refs_select.filter((val) => val === true).length > 0 || tooths_lower_refs_select.filter((val) => val === true).length > 0) {
                                                                const uppers = tooths_upper_refs_select.map((val_, idx) => val_ ? tooths[0][idx] : -1).filter((v) => v !== -1)
                                                                const lowers = tooths_lower_refs_select.map((val_, idx) => val_ ? tooths[1][idx] : -1).filter((v) => v !== -1)
                                                                console.log("MMMMMMMMMMMENNNNNUUUUUUUUUUUUUUUUUU", [...uppers, ...lowers])
                                                                handleTeeth([...uppers, ...lowers], odontoGraphData?.find((act__) => act__.act === key && act__.tooth_id === uppers[0])?.act_id, material, tint.code)
                                                            }
                                                            else {
                                                                handleTooth(tooth, odontoGraphData?.find((act__) => act__.act === key && act__.tooth_id === tooth)?.act_id, material, tint.code)
                                                            }
                                                        },
                                                    }
                                                }
                                                ),
                                            }
                                        ]
                                    }
                                }
                                )
                            }
                        ]
                    }
                })
            )
            //    data?.forEach((act: ToothAct) => handleTooth(act.tooth_id, act.act_id));
        }
    }, [tooth, odontoGraphData, tooths_upper_refs_select, tooths_lower_refs_select])

    useEffect(() => {
        // console.log('INSERT', isInsert, rowToothHover)
        // console.log([...tooths[0], ...tooths[1]].filter((tooth_id: number) => !data?.map((act: ToothAct) => act.tooth_id).includes(tooth_id)));
        [...tooths[0], ...tooths[1]].filter((tooth_id: number) => !data?.map((act: ToothAct) => act.tooth_id).includes(tooth_id)).forEach((element: number) => handleTooth(element, 13));
        data?.forEach((act: ToothAct) => handleTooth(act.tooth_id, act.act_id));
    }, [data])
    ///////////////////////////////////////////////////////////////////////////
    return <div className='py-4 w-full'>
        {/* <Menubar */}
        {/* model={items} */}
        {/* key={'abcdef222'} */}
        {/* ref={cm} */}
        {/* // model={items} */}
        {/* // end={<Button severity='success' tooltip='Enfant' icon={(options)=> <FontAwesomeIcon size='lg' icon={faChild} className="fa-fw layout-menuitem-icon" />} onClick={() => engine.onButtonClick({ key: 'ArrowRight' })}></Button>} */}
        {/* // start={<Button severity='success' tooltip='Adulte' icon={(options)=> <FontAwesomeIcon size='lg' icon={faPerson} />} onClick={() => engine.onButtonClick({ key: 'ArrowLeft' })}></Button>} */}
        {/* />} */}
        {/* <canvas ref={canvasRef} className='border-round' /> */}
        {!read_only && <ContextMenu model={items} ref={cm1} breakpoint="767px" onHide={() => setTooth(0)} />}
        {/* {tooth !== 0 && <span>{tooth}</span>} */}

        {(tooths_upper_refs_select.filter((val) => val === true).length > 0 || tooths_lower_refs_select.filter((val) => val === true).length > 0) && <Stack className='absolute' direction={'column'} spacing={2}>
            <SpeedDial
                buttonStyle={{ height: '3rem', width: '3rem' }}
                model={[
                    {
                        label: 'Travaux',
                        icon: 'pi pi-plus',
                        command: (event: MenuItemCommandEvent) => { cm1.current?.show(event.originalEvent) }
                    },
                    {
                        label: 'Travaux',
                        icon: 'pi pi-times',
                        command: (event: MenuItemCommandEvent) => {
                            setUpperSelectedTeeths(new Array(tooths[0]?.length).fill(false));
                            setLowerSelectedTeeths(new Array(tooths[0]?.length).fill(false));
                            tooths_lower_refs.current.forEach((imgRef) => imgRef.classList.contains('tooth_selected') && imgRef.classList.toggle('tooth_selected'))
                            tooths_upper_refs.current.forEach((imgRef) => imgRef.classList.contains('tooth_selected') && imgRef.classList.toggle('tooth_selected'))
                        }
                    }
                ]
                } direction="down"
            ></SpeedDial>
            {/* <Button icon='pi pi-plus' rounded text raised onClick={(e) => { e.origin = 'select'; console.log(e); cm1.current?.show(e) }} /> */}
            {/* //TODO reset all selected teeth */}
            {/* <Button icon='pi pi-times' rounded text raised onClick={(e) => { console.log(e); setUpperSelectedTeeths(new Array(tooths[0]?.length).fill(false)); }} /> */}
        </Stack>}
        {/* {toothSelectionBtn && <span>{[...tooths_upper_refs_select.filter((val) => val).map((val, idx) => tooths[0][idx]), ...tooths_lower_refs_select.filter((val) => val).map((val, idx) => tooths[1][idx])].join(',\n')}</span>} */}
        <Stack direction={'row'} spacing={1} alignContent={'center'} alignItems={'center'} justifyContent={'center'} >
            {/* <Button  onClick={() => {}}></Button> */}
            <Stack style={{ userSelect: 'none' }} direction={'column'} spacing={0} alignContent={'center'} alignItems={'center'} >
                <Stack className='tooth-stroke' direction={'row'} spacing={0} >
                    {tooths[0]!.map((val, idx) =>
                        <div className={`flex-column flex align-items-center gap-1`}
                            onContextMenu={(e) => {
                                e.preventDefault();
                            }}
                            onClick={(e) => {
                                if (e.ctrlKey && !read_only) {
                                    //if ctrl key is pressed
                                    let _selected_upper_teeth = [...tooths_upper_refs_select];
                                    _selected_upper_teeth[idx] = !tooths_upper_refs_select[idx]
                                    // tooths_upper_refs.current[idx]?.classList.toggle('tooth_selected')
                                    _selected_upper_teeth[idx] ? tooths_upper_refs.current[idx]?.classList.add('tooth_selected') : tooths_upper_refs.current[idx]?.classList.remove('tooth_selected')
                                    setUpperSelectedTeeths([..._selected_upper_teeth]);
                                    // if (_selected_upper_teeth.filter((val) => val).length > 0 || tooths_lower_refs_select.filter((val) => val).length > 0) setToothSelectionBtn(true)
                                    // else setToothSelectionBtn(false)
                                }
                                else {
                                    setTooth(val);
                                    // if ctrl key is not pressed
                                    cm1.current?.show(e);
                                }
                            }}>
                            <img key={val}
                                ref={
                                    (el: HTMLImageElement) => {
                                        tooths_upper_refs.current[idx] = el;
                                        return el;
                                    }
                                }
                                className={`h-6rem sm:h-6rem md:h-6rem relative`}
                                style={{ top: `${idx<=7 ? -Math.round(64*(-idx+7)/16*(-idx+7)/16):-Math.round(64*(idx-8)/16*(idx-8)/16)  }px` }}
                                src={toothsSrcs[0]![idx]!}
                                alt={''}
                                tabIndex={idx}>
                            </img>
                            <span style={{ visibility: 'hidden', fontWeight: 'bold' }}>
                                {val}
                            </span>
                        </div>
                    )}
    
                </Stack>
                <Stack className='tooth-stroke' direction={'row'} spacing={0} >
                    {
                        tooths[1]!.map((val, idx) =>
                            <div className={`flex-column flex align-items-center gap-1`}
                                onContextMenu={(e) => {
                                    e.preventDefault();
                                }}
                                onClick={
                                    (e) => {
                                        if (e.ctrlKey && !read_only) {
                                            //if ctrl key is pressed
                                            let _selected_lower_teeth = tooths_lower_refs_select;
                                            _selected_lower_teeth[idx] = !_selected_lower_teeth[idx]
                                            // tooths_upper_refs.current[idx]?.classList.toggle('tooth_selected')
                                            console.log(_selected_lower_teeth)
                                            console.log(tooths[1])
                                            _selected_lower_teeth[idx] ? tooths_lower_refs.current[idx]?.classList.add('tooth_selected') : tooths_lower_refs.current[idx]?.classList.remove('tooth_selected')
                                            setLowerSelectedTeeths(_selected_lower_teeth);
                                            // if (_selected_lower_teeth.filter((val) => val).length > 0 || tooths_upper_refs_select.filter((val) => val).length > 0) setToothSelectionBtn(true)
                                            // else setToothSelectionBtn(false)
                                        }
                                        else {
                                            setTooth(val);
                                            // if ctrl key is not pressed
                                            cm1.current?.show(e);
                                        }
                                    }
                                }
                            >
                                <span style={{ visibility: 'hidden', fontWeight: 'bold' }}>
                                    {val}
                                </span>
                                <img key={val}
                                    ref={
                                        (el: HTMLImageElement) => {
                                            tooths_lower_refs.current[idx] = el;
                                            return el;
                                        }
                                    }
                                    style={{ top: `${idx<=7 ? Math.round(64*(-idx+7)/16*(-idx+7)/16):Math.round(64*(idx-8)/16*(idx-8)/16)  }px` }}
                                    className={`h-5rem sm:h-6rem  ${[45,46,47,48,36,37,38].includes(val)?'md:h-6rem':'md:h-6rem'} relative`}
                                    src={toothsSrcs[1]![idx]!}
                                    alt={''} tabIndex={idx}>
                                </img>
                            </div>)
                    }

                </Stack>
            </Stack>
            {/* <Button  onClick={() => {} }></Button> */}
        </Stack>
    </div>
}

export default OdontoGraph
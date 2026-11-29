import React, { useRef, useEffect, useMemo } from 'react'
import Engine from '../../../../utils/odontCanvas/core/engine'
import { ContextMenu } from 'primereact/contextmenu';
import { Menubar } from 'primereact/menubar';
import { Button } from 'primereact/button';
import { Stack } from '@mui/material';
import { MegaMenu } from 'primereact/megamenu';
import { MenuItem } from 'primereact/menuitem';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChild, faPerson } from '@fortawesome/free-solid-svg-icons'
import { Image } from 'primereact/image';
import { Card } from 'primereact/card';

const OdontoGraph = (props: any) => {
const tooth_seed = [18,17,16,15,14,13,12,11]
    const { read_only, data, onChange, ...rest } = props
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const keys_mapping : any = Engine.keyMap2
    const engine = new Engine(onChange) ;
    let engineRef = useRef<Engine>(engine);
    let items: MenuItem[] = [

        {
            // label: "Damages",
            className: "odonto",
            icon: 'pi pi-plus-circle',

            items: Object.entries(Engine.keyMap).sort((a, b) => keys_mapping[a[0]].localeCompare(keys_mapping[b[0]])).map(([key, value], index) => {
                return {
                    label: keys_mapping[key], icon: 'pi pi-plus', command: () => {
                        // engine.setDamage(engine.keyMapper({ key: key }))
                        engineRef.current.currentType = 0;
                        let damage;            
                        let keyo = Number(key);
            
                        if (isNaN(keyo)) {
                            damage = engineRef.current.keyMapper({ key: key });
                        } else {
                            damage = keyo;
                        }
            
                        engineRef.current.setDamage(damage);
                    }
                }
            })
        },
        {
            label: '', icon: 'pi pi-undo', command: () => {

                engineRef.current.onButtonClick({ key: 'z' })
            }
        },
        // {
        //     label: '', icon: 'pi pi-palette', command: () => {

        //         engineRef.current.setDataSource(odonto_data)

        //     }
        // },
        // {
        //     label: '', icon: 'pi pi-print', command: () => {

        //         engineRef.current.onButtonClick({ key: 'p' })
        //     }
        // },
        {
            label: '', icon: 'pi pi-print', command: () => {

                engineRef.current.onButtonClick({ key: '-' })
            }
        },
        {
            label: 'Debug', icon: 'pi pi-debug', command: () => {

                engineRef.current.onButtonClick({ keyCode: 81, which: 81, ctrlKey: true })
            }
        },


        {
            label: 'Enfant/Adulte', command: () => {

                engineRef.current.adultShowing ? engineRef.current.onButtonClick({ key: 'ArrowRight' }) :
                engineRef.current.onButtonClick({ key: 'ArrowLeft' })
            }
        },
    ]
    
    const cm = useRef<Menubar | null>(null);
    const cm1 = useRef<ContextMenu | null>(null);
    const odonto_data = [{ "tooth": 18, "damage": 1, "diagnostic": "", "surface": "18_D", "note": "" }, { "tooth": 18, "damage": 1, "diagnostic": "", "surface": "18_V", "note": "" }, { "tooth": 16, "damage": "10", "diagnostic": "", "surface": "0", "note": "" }, { "tooth": 12, "damage": "15", "diagnostic": "", "surface": "0", "note": "" }, { "tooth": 11, "damage": "15", "diagnostic": "", "surface": "0", "note": "" }, { "tooth": 21, "damage": "29", "diagnostic": "", "surface": "0", "note": "" }, { "tooth": 22, "damage": "29", "diagnostic": "", "surface": "0", "note": "" }, { "tooth": 23, "damage": "29", "diagnostic": "", "surface": "0", "note": "" }, { "tooth": 24, "damage": "29", "diagnostic": "", "surface": "0", "note": "" }, { "tooth": 42, "damage": "9", "diagnostic": "", "surface": "0", "note": "" }, { "tooth": 41, "damage": "9", "diagnostic": "", "surface": "0", "note": "" }, { "tooth": 31, "damage": "9", "diagnostic": "", "surface": "0", "note": "" }, { "tooth": 32, "damage": "25", "diagnostic": "", "surface": "0", "note": "" }, { "tooth": 33, "damage": "26", "diagnostic": "", "surface": "0", "note": "" }, { "tooth": 37, "damage": "15", "diagnostic": "", "surface": "0", "note": "" }]
    //Engine.prototype.onTextBoxClicked = (textbox) => { engine.setTextToTextBox(textbox, "AAA"); alert(textbox.text); }
    

    useEffect(() => {

        // engine = new Engine(onChange)
        const canvas = canvasRef.current
      
        canvas!.width = 710
        canvas!.height = 452

        engine.setCanvas(canvas);

        engine.init();

        if(!read_only){window.oncontextmenu = () => false;
        canvas!.addEventListener('mousedown', function (event) {
            // event.preventDefault();
            // event.stopPropagation();
            engine.onMouseClick(event, cm1.current);

        }, false);

        canvas!.addEventListener('mousemove', function (event) {
            engine.onMouseMove(event);
        }, false);
        window.addEventListener('resize', function (evt) {
            const html_canvas = document.getElementsByTagName('canvas')[0]
            console.log("CANVAS RESIZE", html_canvas)
            canvas!.width = html_canvas!.clientWidth
            canvas!.height = html_canvas!.clientHeight
            engine.setCanvas(canvas!)
        }, false);

        window.addEventListener('keydown', function (event) {
            engine.onButtonClick(event);
        }, false);}
        if(data) engine.setDataSource(data);
        // engine.loadPatientData("Magdalena",
        //     "Reda Taleb",
        //     "1002",
        //     "hc 001",
        //     "26/02/2018",
        //     "Amin Sebane",
        //     "Test specifications",
        //     "Test observations");
    }, [])

    useEffect(() => {
        const canvas = canvasRef.current
        const html_canvas =  document.getElementsByTagName('canvas')[0]
            console.log("CANVAS RESIZE",html_canvas)
            canvas!.width = html_canvas!.clientWidth
            canvas!.height = html_canvas!.clientHeight
    }, []);
    useEffect(() => {
        return () => { window.oncontextmenu = () => true; };
    }, []);
    return <Stack direction={'column'} spacing={1} >
        <Stack direction={'row'} spacing={1} >
            {[...tooth_seed,...Array.from(tooth_seed, x => x + 10).reverse()].map((val) =><Card>{val}</Card>)}
        </Stack>
        <Stack direction={'row'} spacing={1} >
        {[...Array.from(tooth_seed, x => x + 30),...Array.from(tooth_seed, x => x + 20).reverse()].map((val) =><Card>{val}</Card>)}

        </Stack>
    </Stack>
}

export default OdontoGraph
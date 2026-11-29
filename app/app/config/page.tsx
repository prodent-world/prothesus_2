'use client';
import React, { useState, useEffect, useRef } from 'react';
import { Tree, TreeCheckboxSelectionKeys, TreeMultipleSelectionKeys } from 'primereact/tree';
import { TreeTable, TreeTableSelectionKeysType } from 'primereact/treetable';
import { Column, ColumnBodyOptions, ColumnEditorOptions, ColumnEvent } from 'primereact/column';
import { TreeNode } from 'primereact/treenode';
import { PermissionsEditor } from '@/components/permissions-editor';
import { DataTable } from 'primereact/datatable';
import OdontoGraph from '../cases/(components)/OdontoGraph';
import { DataView, DataViewLayoutOptions } from 'primereact/dataview';
import { Button } from 'primereact/button';
import { Rating } from 'primereact/rating';
import { Tag } from 'primereact/tag';
import { createClient } from '@/utils/supabase/client';
import useSWR from 'swr';
import { FilterMatchMode } from 'primereact/api';
import { ConfirmPopup, confirmPopup } from 'primereact/confirmpopup';
import { Dropdown } from 'primereact/dropdown';
import { Panel } from 'primereact/panel';
import { Menu, Stack } from '@mui/material';
import { InputSwitch } from 'primereact/inputswitch';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { classNames } from 'primereact/utils';
import { Dialog } from 'primereact/dialog';
import { Toast } from 'primereact/toast';
import { Lines } from 'react-svg-textures/umd/react-svg-textures';
import { ColorPicker } from 'primereact/colorpicker';
import { Can } from '@/app/Can';

const TreeDemo = () => {
  const supabase = createClient();
  const { data: configs_data, error: configs_error, isLoading: configs_isLoading, mutate: mutate_configs } = useSWR('/test0/configs', async () => {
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
  const { data: permissions_data, error: permissions_error, isLoading: permissions_isLoading, mutate: mutate_permissions } = useSWR('/test0/permissions', async () => {
    const { data, error } = await supabase.from("users_roles_permissions").select(`*`)
    // eslint-disable-next-line no-console
    console.log("permissions", data);
    if (!error)
      return data
    else return []
  });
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
  const { data: clinics_labs_data, error: clinics_labs_error, isLoading: clinics_labs_loading, mutate } = useSWR('/test0/clinics_labs', async () => {
    const { data, error } = await supabase.from("clinics_labs").select(
      `id,clinic:clinic_id(*),
      lab:laboratory_id(*),
      approved
        `
    )
    // eslint-disable-next-line no-console
    console.log("clinics_labs", data);
    if (!error)
      return data
    else return []

  });
  const [filters, setFilters] = useState({
    global: { value: null, matchMode: FilterMatchMode.CONTAINS },
    "clinic.name": { value: null, matchMode: FilterMatchMode.CONTAINS },
    "lab.name": { value: null, matchMode: FilterMatchMode.CONTAINS },
    approved: { value: null, matchMode: FilterMatchMode.EQUALS }
  });
  const [correspondencesData, setCorrespondencesData] = useState([])
  const [permissions, setPermissions] = useState([]);
  const [files, setFiles] = useState<TreeNode[]>([]);
  const [addDialogVisible, setAddDialogVisible] = useState(false);
  const [addType, setAddType] = useState("tints");
  const [addTypeVal, setAddTypeVal] = useState("");
  const [addTypeVal2, setAddTypeVal2] = useState("6466f1");
  const [files2, setFiles2] = useState<TreeNode[]>([]);
  const [selectedFileKeys, setSelectedFileKeys] = useState<string | TreeMultipleSelectionKeys | TreeCheckboxSelectionKeys | null>(null);
  const [selectedFileKeys2, setSelectedFileKeys2] = useState<TreeTableSelectionKeysType | null>(null);
  const [layout, setLayout] = useState('grid');
  const [layout1, setLayout1] = useState('grid');
  useEffect(() => {
    // NodeService.getFiles().then((files) => setFiles(files));
    // NodeService.getFilesystem().then((files) => setFiles2(files));
    setCorrespondencesData(clinics_labs_data)
  }, [clinics_labs_data]);
  useEffect(() => {

    setPermissions(permissions_data)
  }, [permissions_data]);

  const getSeverity = (product) => {
    switch (product.inventoryStatus) {
      case 'INSTOCK':
        return 'success';

      case 'LOWSTOCK':
        return 'warning';

      case 'OUTOFSTOCK':
        return 'danger';

      default:
        return null;
    }
  };

  const listItem = (product, index) => {
    return (
      <div className="col-12" key={product.id}>
        <div className={classNames('flex flex-column xl:flex-row xl:align-items-start p-4 gap-4', { 'border-top-1 surface-border': index !== 0 })}>
          {/* <img className="w-5 sm:w-16rem xl:w-4rem  block xl:block mx-auto border-round" src={`/images/tint.png`} alt={product.name} /> */}

          <div className="flex flex-column sm:flex-row justify-content-between align-items-center xl:align-items-start flex-1 gap-4">
            <div className="flex flex-column align-items-center sm:align-items-start gap-3">
              <div className="text-2xl font-bold text-900">{product.name}</div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  function stringToColorCode(str) {
    var color_codes = {};

    return (str in color_codes) ? color_codes[str] : (color_codes[str] = '#' + ('000000' + (Math.random() * 0xFFFFFF << 0).toString(16)).slice(-6));
  }
  const gridItem = (material: string) => {

    return (
      <div className="col-2 sm:col-2 lg:col-2 xl:col-2 p-1" key={material}>
        <div className="p-2 border-1 surface-border surface-card border-round">

          <div className="flex flex-column align-items-center gap-2 py-2">
            {/* <img className="w-4 shadow-2 border-round" src={`/images/material.png`} alt={material} /> */}
            <svg width={50} height={50}>
              <Lines
                id={`pattern_${material.replaceAll(' ', '_')}`}
                strokeWidth={4}
                stroke={stringToColorCode(material)}
                size={10}
                orientation="6/8"
                background={stringToColorCode("yellow")}
              />
              <rect cx={0} cy={0} width={50} height={50} fill={`url(#pattern_${material.replaceAll(' ', '_')})`} />
            </svg>
            <div className="font-bold">{material}</div>
            <Button size='small' severity='danger' rounded text icon='pi pi-trash'
              onClick={
                async () => {
                  const { data, error } = await supabase.from('configs').update({ config: [...configs_data?.find((cfg) => cfg.name === "materials").config.filter((material_) => material_ !== material)] }).eq('name', "materials")
                  if (!error) {
                    mutate_configs()
                    setAddDialogVisible(false)
                  }
                }
              }
            />
          </div>
        </div>
      </div>
    );
  };
  const gridItem1 = (tint) => {
    const style = {
      // filter: `drop-shadow(0px 1000px 0 ${tint.hex})`,
      // transform: `translateY(-1000px)`,
      // width:30,
      // filter: `
      // drop-shadow(0px 1000px 0 ${tint.hex})
      // drop-shadow(1px 1px 0 var(--primary-color))
      // drop-shadow(-1px 1px 0 var(--primary-color))
      // drop-shadow(1px -1px 0 var(--primary-color))
      // drop-shadow(-1px -1px 0 var(--primary-color))`

    }
    return (
      <div className="col-2 sm:col-2 lg:col-2 xl:col-2 p-1" key={tint.code}>
        <div className="p-1 border-1 surface-border surface-card border-round">

          <div className="flex flex-column align-items-center gap-1 py-2">
            <div className='w-3rem h-3rem border-circle border-solid border-primary-500 hover:border-primary-900' style={{ backgroundColor: `${tint.hex}` }}></div>
            {/* <img style ={style}  src={'/images/tinted.png'} alt={tint.code} /> */}
            <div className="font-bold">{tint.code}</div>
            <Button size='small' severity='danger' rounded text icon='pi pi-trash'
              onClick={

                async () => {
                  const { data, error } = await supabase.from('configs').update({ config: [...configs_data?.find((cfg) => cfg.name === "tints").config.filter((tint_) => tint_ !== tint)] }).eq('name', "tints")
                  if (!error) {
                    mutate_configs()
                    setAddDialogVisible(false)
                  }
                }
              }
            />
          </div>

        </div>
      </div>
    );
  };
  const itemTemplate = (product, layout, index) => {
    if (!product) {
      return;
    }

    if (layout === 'list') return listItem(product, index);
    else if (layout === 'grid') return gridItem(product);
  };
  const itemTemplate1 = (product, layout, index) => {
    if (!product) {
      return;
    }

    if (layout1 === 'list') return listItem(product, index);
    else if (layout1 === 'grid') return gridItem1(product);
  };

  const listTemplate = (products, layout) => {
    return <div className="grid grid-nogutter">{products.map((product, index) => itemTemplate(product, layout, index))}</div>;
  };
  const configMenu = useRef(null);
  const toastRef = useRef<any>(null);
  const tintTemplateAddDialog = () => { }
  const materialTemplateAddDialog = () => { }
  const headerTemplate = (options, title) => {
    const className = `p-panel-header justify-content-space-between`;
    return (
      <div className={className}>
        <div className="flex align-items-center gap-2">
          {/* <i className="pi pi-fw pi-users text-2xl text-yellow-700"></i> */}
          <h5>{title}</h5>
        </div>
        <div>
          {!options.collapsed && <Button
            icon='pi pi-plus'
            severity='success'
            className="p-panel-header-icon p-link mr-2"
            onClick={
              (e) => {
                let corresp = {
                  "approved": false,
                  "clinic": {
                    "id": 0,
                    "name": "",
                  },
                  "lab": {
                    "id": 0,
                    "name": "",
                  }
                }
                let _correspondencesData = [corresp, ...correspondencesData,]
                setCorrespondencesData(_correspondencesData)

              }
            }
          />
          }
          {options.togglerElement}
        </div>
      </div>
    );
  };
  const headerTemplateRolesPermissions = (options, title) => {
    const className = `p-panel-header justify-content-space-between`;
    return (
      <div className={className}>
        <div className="flex align-items-center gap-2">
          {/* <i className="pi pi-fw pi-users text-2xl text-yellow-700"></i> */}
          <h5>{title}</h5>
        </div>
        <div>
          {!options.collapsed && <Button
            icon='pi pi-expand'
            severity='success'
            className="p-panel-header-icon p-link mr-2"
            onClick={
              (e) => {
                goFullScreen('panel-roles')
              }
            }
          />
          }
          {!options.collapsed && <Button
            icon='pi pi-plus'
            severity='success'
            className="p-panel-header-icon p-link mr-2"
            onClick={
              (e) => {
                let perm = {
                  "role": "",
                  "subject": "",
                  "read": false,
                  "update": false,
                  "delete": false,
                  "create": false,
                  "import": false,
                  "export": false,
                  "print": false,
                }
                let _permissions = [perm, ...permissions]
                setPermissions(_permissions)

              }
            }
          />}
          {options.togglerElement}
        </div>
      </div>
    );
  };
  const handlePermissions = async (permissions) => {
    setPermissions(permissions);
    await mutate_permissions(permissions)
    const _upserts = permissions.filter((d) => d.id !== undefined)
    const _inserts = permissions.filter((d) => d.id === undefined)
    console.log(_upserts, _inserts)
    if (_upserts.length > 0) {
      const { data, error } = await supabase.from("users_roles_permissions").upsert(_upserts).select();
      if (!error)
        toastRef.current.show({ severity: 'info', summary: 'Info', detail: 'Permissions mises à jour' });
      else
        toastRef.current.show({ severity: 'error', summary: 'Info', detail: 'Erreur lors de la mise à jour des permissions ' });
    }

    if (_inserts.length > 0) {
      const { data, error } = await supabase.from("users_roles_permissions").insert(_inserts).select();
      if (!error)
        toastRef.current.show({ severity: 'info', summary: 'Info', detail: 'Permissions mises à jour' });
      else
        toastRef.current.show({ severity: 'error', summary: 'Info', detail: 'Erreur lors de la mise à jour des permissions ' });
    }


  }
  const onRowEditComplete = async (e) => {
    let _correspondencesData = [...correspondencesData!];

    let { newData, index } = e;
    console.log(newData)
    _correspondencesData[index] = newData;
    // setCorrespondencesData(_correspondencesData)
    const _upserts = _correspondencesData.map((d) => { if (d.id) return { id: d.id, clinic_id: d.clinic.id, laboratory_id: d.lab.id, approved: d.approved }; else return { clinic_id: d.clinic.id, laboratory_id: d.lab.id, approved: d.approved } }).filter((d) => d.id !== undefined)
    const _inserts = _correspondencesData.map((d) => { if (d.id) return { id: d.id, clinic_id: d.clinic.id, laboratory_id: d.lab.id, approved: d.approved }; else return { clinic_id: d.clinic.id, laboratory_id: d.lab.id, approved: d.approved } }).filter((d) => d.id === undefined)
    console.log(_upserts, _inserts)
    if (_upserts.length > 0) {
      const { data, error } = await supabase.from("clinics_labs")
        .upsert(_upserts).select()
    }

    if (_inserts.length > 0) {
      const { data: data1, error: error1 } = await supabase.from("clinics_labs")
        .insert(_inserts).select()
    }
    mutate(_correspondencesData);
  };
  const onCellEditComplete = (e: ColumnEvent) => {
    console.log(e)
    let { rowData, newValue, field, originalEvent: event } = e;
    if (field === "approved")
      rowData[field] = newValue
    if (field === "clinic")
      rowData[field] = newValue
    if (field === "lab")
      rowData[field] = newValue
  }
  const confirmDeleteCorrepondence = (act: any, event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    console.log("ffffffff___________")
    console.log(act)
    confirmPopup({
      target: event.currentTarget,
      message: 'Voulez vous supprimer l\'enregistrement ?',
      acceptLabel: 'OUI',
      rejectLabel: 'Non',
      closeOnEscape: true,
      dismissable: true,
      icon: 'pi pi-exclamation-triangle',
      accept: async () => {
        console.log("ffffffff")
        const { data, error } = await supabase.from("clinics_labs").delete().match({ id: act.id })
        if (!error) mutate();
      },
      reject: () => { }
    });
  };
  const actionBodyTemplate = (rowData: any, options: ColumnBodyOptions) => {
    return (
      <React.Fragment>
        {!options.rowEditor?.editing && <Button icon="pi pi-pencil" rounded outlined severity="info" onClick={(e) => { console.log("ffffffff"); options.rowEditor?.element?.props.onClick(e) }} />}
        {options.rowEditor?.editing && <Button icon="pi pi-save" rounded outlined severity="success" onClick={(e) => { console.log("ffffffff"); options.rowEditor?.onSaveClick(e) }} />}
        {options.rowEditor?.editing && <Button icon="pi pi-times" rounded outlined severity="info" onClick={(e) => { console.log("ffffffff"); options.rowEditor?.onCancelClick(e) }} />}
        {!options.rowEditor?.editing && <Button icon="pi pi-trash" rounded outlined severity="danger" onClick={(e) => { console.log("ffffffff"); confirmDeleteCorrepondence(rowData, e) }} />}
      </React.Fragment>
    );
  };
  const header = () => {
    return (
      <div className="flex flex-row justify-content-between align-items-center">
        {/* <DataViewLayoutOptions layout={layout} onChange={(e) => setLayout(e.value)} /> */}
        <h6><b>Matériaux</b></h6>
        <Button size='small' icon='pi pi-plus' onClick={() => { setAddType('materials'), setAddDialogVisible(true) }} />
      </div>
    );
  };
  const header1 = () => {
    return (
      <div className="flex flex-row justify-content-between align-items-center">
        {/* <DataViewLayoutOptions layout={layout1} onChange={(e) => setLayout1(e.value)} /> */}
        <h6><b>Teintes</b></h6>
        <Button size='small' icon='pi pi-plus' onClick={() => { setAddType('tints'), setAddDialogVisible(true) }} />
      </div>
    );
  };
  function goFullScreen(elementID: string) {

    var elem = document.getElementById(elementID);
    console.log(elem)
    elem?.classList.toggle('w-full')
    elem?.classList.toggle('h-full')
    if (elem?.requestFullscreen) {
      elem.requestFullscreen();
    }
    else if (elem?.mozRequestFullScreen) {
      elem?.mozRequestFullScreen();
    }
    else if (elem?.webkitRequestFullscreen) {
      elem.webkitRequestFullscreen();
    }
    else if (elem?.msRequestFullscreen) {
      elem.msRequestFullscreen();
    }
  }
  return (
    <div className="grid">
      <div className="col-12">
        <Panel toggleable header={
          <h5>Région</h5>}>
          <div className="grid">
            <div className="col-12 md:col-6 flex flex-row" >
              <div className="card p-fluid">
                {/* <h5>Monnaie</h5> */}
                <div className="field">
                  <label htmlFor="money">Devise</label>
                  <Dropdown filter id="money" value='DZD' options={Intl.supportedValuesOf("currency")} />
                </div>
                <div className="field">
                  <label htmlFor="timezone">Fuseau horaire</label>
                  <Dropdown filter id="timezone" value='Africa/Algiers' options={Intl.supportedValuesOf("timeZone")} />
                </div>
                {/* <div className="field">
                  <label htmlFor="age1">Age</label>
                  <InputText id="age1" type="text" />
                </div> */}
              </div>
              <div className="card p-fluid">
                {/* <h5>Monnaie</h5> */}
                <div className="field">
                  <label htmlFor="money">Devise</label>
                  <Dropdown filter id="money" value='DZD' options={Intl.supportedValuesOf("currency")} />
                </div>
                <div className="field">
                  <label htmlFor="timezone">Fuseau horaire</label>
                  <Dropdown filter id="timezone" value='Africa/Algiers' options={Intl.supportedValuesOf("timeZone")} />
                </div>
                {/* <div className="field">
                  <label htmlFor="age1">Age</label>
                  <InputText id="age1" type="text" />
                </div> */}
              </div>
            </div>
          </div>
        </Panel>
      </div>
      <div className="col-12">
        <Panel toggleable header={<h5>Etats de sortie</h5>}>
        </Panel>
      </div>
      <div className="col-12">
        <Panel toggleable header={<h5>Matériaux & Teintes</h5>}>
          <Stack spacing={2} className='w-full' alignItems={'center'} alignContent={'center'} direction={'column'}>
            <DataView className='w-full' value={configs_data?.find((cfg) => cfg.name === "materials")?.config} itemTemplate={itemTemplate} layout={layout} header={header()} />
            <DataView className='w-full' value={configs_data?.find((cfg) => cfg.name === "tints")?.config} itemTemplate={itemTemplate1} layout={layout1} header={header1()} />

          </Stack>
        </Panel>
      </div>
      <Can I='read' a='permissions'>
        <div className="col-12">
          <Panel toggleable headerTemplate={(options) => headerTemplate(options, "Correspondances Cliniques/Laboratoires")}>
            <ConfirmPopup />
            <DataTable
              stripedRows
              value={correspondencesData}
              sortMode='multiple' removableSort
              paginator rows={5} rowsPerPageOptions={[5, 10, 25, 50]}
              loading={clinics_labs_loading}
              filterDisplay="menu"
              globalFilterFields={["clinic.name", "lab.name", "approved"]}
              filters={filters}
              editMode='row'
              onRowEditComplete={onRowEditComplete}
            >
              <Column
                onCellEditComplete={onCellEditComplete}
                filter field="clinic" header="Clinique/Cabinet"
                sortField='clinic.name'
                filterField='clinic.name'
                body={(options) => options.clinic?.name || '-'}
                editor={(options: ColumnEditorOptions) => <Dropdown filter onChange={(e) => { console.log("cliniic", e); options.editorCallback?.(e.value) }} value={clinics_data?.find((clinic) => clinic.name === options.value.name)} options={clinics_data} optionLabel='name' placeholder='Clinicque'></Dropdown>} sortable
              />
              <Column
                onCellEditComplete={onCellEditComplete}
                filter field="lab" header="Laboratoire" sortable
                sortField='lab.name'
                filterField='lab.name'
                body={(options) => options.lab?.name || '-'}
                editor={(options: ColumnEditorOptions) => <Dropdown filter onChange={(e) => options.editorCallback?.(e.value)} value={labs_data?.find((lab) => lab.name === options.value.name)} options={labs_data} optionLabel='name' placeholder='Laboratoire'></Dropdown>}
              />
              <Column
                onCellEditComplete={onCellEditComplete}
                filter align={'center'} field="approved" header="Approuvée" body={(options) => options.approved ? "Oui" : "Non"} sortable
                editor={(options: ColumnEditorOptions) => <InputSwitch checked={options.value} onChange={(e) => { console.log("approved", e); options.editorCallback?.(e.value) }} />}
              />
              <Column rowEditor={true} align={'center'} header="Action" body={(data, options) => actionBodyTemplate(data, options)} sortable />
            </DataTable>
          </Panel>
        </div>
        <div className="col-12">
          <Panel id='panel-roles' toggleable headerTemplate={(options) => headerTemplateRolesPermissions(options, "Rôles & Permissions")}
          >
            <PermissionsEditor permissions={permissions} updatePermissions={handlePermissions}></PermissionsEditor>
          </Panel>
        </div>
      </Can>
      {/* <div className="col-12">
        <Panel toggleable header={<h5>Odontogramme</h5>}>
          <OdontoGraph />
        </Panel>
      </div> */}
      <Toast ref={toastRef} />
      <Dialog header={addType === 'tints' ? "Ajouter une teinte" : "Ajouter un matériau"} visible={addDialogVisible} onHide={() => { if (!addDialogVisible) return; setAddDialogVisible(false); }}>
        <div className="grid">
          <div className="col-12 md:col-12">
            <div className="card p-fluid">
              {addType === 'tints' && <div className="field flex">
                <label htmlFor="tint">Teinte</label>
                <ColorPicker format="hex" id="tint" onChange={(e) => setAddTypeVal2(e.value)} />
              </div>}
              <div className="field">
                <label htmlFor="name1">Nom</label>
                <InputText id="name1" type="text" onChange={(e) => setAddTypeVal(e.target.value)} />
              </div>
              <div className="field">
                <Button icon='pi pi-save' className='w-full'
                  onClick={
                    async () => {
                      if (addType === 'tints') {
                        const { data, error } = await supabase.from('configs').update({ config: [...configs_data?.find((cfg) => cfg.name === addType).config, { code: addTypeVal, hex: `#${addTypeVal2}`, img: '' }] }).eq('name', addType)
                        if (!error) {
                          mutate_configs()
                          setAddDialogVisible(false)
                        }
                      }
                      else if (addType === 'materials') {
                        const { data, error } = await supabase.from('configs').update({ config: [...configs_data?.find((cfg) => cfg.name === addType).config, addTypeVal] }).eq('name', addType)
                        if (!error) {
                          mutate_configs()
                          setAddDialogVisible(false)
                        }
                      }
                    }
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </Dialog>
    </div>
  );
};

export default TreeDemo;
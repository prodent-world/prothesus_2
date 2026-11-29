import { Stack, ToggleButton } from "@mui/material";
import { Button } from "primereact/button";
import { Column, ColumnBodyOptions, ColumnEditorOptions, ColumnEvent } from "primereact/column";
import { confirmPopup } from "primereact/confirmpopup";
import { DataTable } from "primereact/datatable";
import { Dropdown } from "primereact/dropdown";
import { InputSwitch } from "primereact/inputswitch";
import { InputText } from "primereact/inputtext";
import React, { useState } from "react";

export const PermissionsEditor = ({ permissions, updatePermissions }) => {
  return (
    <div >
      {/* <h5>Permission Editor</h5> */}
      {/* <p>Update permission toggle below to see changes on tables</p> */}
      <ResourcePermissionEditor

        updatePermissions={updatePermissions}
        resourcePermission={
          permissions
        }
      />
    </div>
  );
};
const headerTemplate = (data) => {
  return (
    <div className="flex align-items-center gap-2">

      <span className="font-bold">{data.role}</span>
    </div>
  );
};

const ResourcePermissionEditor = ({
  resourcePermission,
  updatePermissions,
}) => {
  const [expandedRows, setExpandedRows] = useState([]);
  const onCellEditComplete = (e: ColumnEvent) => {
    console.log(e)
    let { rowData, newValue, field, originalEvent: event } = e;
    // if (field === "approved")
    //   rowData[field] = newValue
    // if (field === "clinic")
    //   rowData[field] = newValue
    // if (field === "lab")
      rowData[field] = newValue
  }
  const actionBodyTemplate = (rowData: any, options: ColumnBodyOptions) => {
    return (
      <Stack direction={'row'}>
        {!options.rowEditor?.editing && <Button icon="pi pi-pencil" rounded outlined severity="info" onClick={(e) => { console.log("ffffffff"); options.rowEditor?.element?.props.onClick(e) }} />}
        {options.rowEditor?.editing && <Button icon="pi pi-save" rounded outlined severity="success" onClick={(e) => { console.log("ffffffff"); options.rowEditor?.onSaveClick(e) }} />}
        {options.rowEditor?.editing && <Button icon="pi pi-times" rounded outlined severity="info" onClick={(e) => { console.log("ffffffff"); options.rowEditor?.onCancelClick(e) }} />}
        {!options.rowEditor?.editing && <Button icon="pi pi-trash" rounded outlined severity="danger" onClick={(e) => { console.log("ffffffff"); confirmDeleteCorrepondence(rowData, e) }} />}
      </Stack>
    );
  };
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
        // console.log("ffffffff")
        // const { data, error } = await supabase.from("clinics_labs").delete().match({ id: act.id })
        // if (!error) 
        //   return //mutate();
      },
      reject: () => { }
    });
  };
  const onRowEditComplete = async (e) => {
    let _resourcePermission = [...resourcePermission!];
    let { newData, index,data } = e;
    // _resourcePermission[_resourcePermission.findIndex((data_)=> data_.id = data.id)] = newData;
    // console.log("0000000000000000000000000000000000000000000000",e,_resourcePermission.findIndex((data_)=> data_.id === data))

    console.log(newData,_resourcePermission)

    updatePermissions([..._resourcePermission.filter((p)=>p.id!==newData.id),newData])
    // const _upserts = _resourcePermission.filter((d) => d.id !== undefined)
    // const _inserts = _resourcePermission.filter((d) => d.id === undefined)
    // console.log(_upserts, _inserts)
    // if (_upserts.length > 0) {
      // const { data, error } = await supabase.from("users_roles_permissions")
      //   .upsert(_upserts).select()
    // }

    // if (_inserts.length > 0) {
      // const { data: data1, error: error1 } = await supabase.from("users_roles_permissions")
      //   .insert(_inserts).select()
    // }
    //mutate(_resourcePermission);
  };
  return (
    <DataTable
      // expandedRows={expandedRows} 
      // onRowToggle={(e) => setExpandedRows(e.data)}      
      // expandableRowGroups
      // rowGroupHeaderTemplate={headerTemplate}
      // rowGroupMode="subheader"
      // groupRowsBy="role"
      editMode='row'
      onRowEditComplete={onRowEditComplete}
      removableSort
      // sortMode="single"
      // sortOrder={1} sortField="role" 
      value={resourcePermission} responsiveLayout="scroll">
      {/* <Column field="role" header="Rôle" sortable></Column> */}
      <Column align={'center'} field="role" header="Rôle"
        onCellEditComplete={onCellEditComplete}
        editor={(options: ColumnEditorOptions) =>
          <Dropdown
            id={`role_input`}
            options={['admin','prothesiste','dentiste']}
            name={`role_input`}
            value={options.value}
            placeholder="Nouveau rôle ou rôle existant"
            onChange={(e) => {
              options.editorCallback?.(e.target.value)        
            }
            }
          />}

        sortable />
      <Column align={'center'} field="subject" header={"Ressource"} bodyClassName={"font-bold"}
        onCellEditComplete={onCellEditComplete}
        editor={(options: ColumnEditorOptions) =>
          <InputText
            id={`subject_input`}
            name={`subject_input`}
            value={options.value}
            placeholder="Nouvelle ressource ou ressource existante"
            onChange={(e) => {
              options.editorCallback?.(e.target.value)
            }}
          />
        } sortable />
      <Column align={'center'} field="read" header="Lecture"
        editor={(options: ColumnEditorOptions) => <InputSwitch checked={options.value} onChange={(e) => { console.log("approved", e); options.editorCallback?.(e.value) }} />}
        body={(data,options) => data.read ? "Oui" : "Non"} 
        onCellEditComplete={onCellEditComplete}
        // body={(data) => <InputSwitch
        //   type="checkbox"
        //   id={`switch-read`}
        //   name={`switch-read`}
        //   role="switch"
        //   checked={data.read}
        //   onChange={(e) => {
        //     const checked = e.target.value;
        //     console.log(data)
        //     console.log(resourcePermission.filter((subject)=>subject.subject!==data.subject && subject.role!==data.role));
        //     const tmp = resourcePermission.indexOf(data)
        //     const tmp_array = resourcePermission
        //     tmp_array[tmp] = {...data,read:checked}
        //     updatePermissions([...tmp_array]);

        //   }}
        // />} 
        sortable>
      </Column>
      <Column align={'center'} field="update" header="Changement"
        editor={(options: ColumnEditorOptions) => <InputSwitch checked={options.value} onChange={(e) => { console.log("approved", e); options.editorCallback?.(e.value) }} />}
        body={(data,options) => data.update ? "Oui" : "Non"} 
        onCellEditComplete={onCellEditComplete}
        // body={(data) => <InputSwitch
        //   type="checkbox"
        //   id={`switch-update`}
        //   name={`switch-update`}
        //   role="switch"
        //   checked={data.update}
        //   onChange={(e) => {
        //     const checked = e.target.value;
        //     console.log(data)
        //     console.log(resourcePermission.filter((subject)=>subject.subject!==data.subject && subject.role!==data.role));
        //     const tmp = resourcePermission.indexOf(data)
        //     const tmp_array = resourcePermission
        //     tmp_array[tmp] = {...data,update:checked}
        //     updatePermissions([...tmp_array]);
        //   }}
        // />} 
        sortable>
      </Column>
      <Column align={'center'} field="create" header="Insertion"
        editor={(options: ColumnEditorOptions) => <InputSwitch checked={options.value} onChange={(e) => { console.log("approved", e); options.editorCallback?.(e.value) }} />}
        body={(data,options) => data.create ? "Oui" : "Non"} 
        onCellEditComplete={onCellEditComplete}
        // body={(data) =>
        //   <InputSwitch
        //     type="checkbox"
        //     id={`switch-create`}
        //     name={`switch-create`}
        //     role="switch"
        //     checked={data.create}
        //     onChange={(e) => {
        //       const checked = e.target.value;
        //       console.log(data)
        //       console.log(resourcePermission.filter((subject)=>subject.subject!==data.subject && subject.role!==data.role));
        //       const tmp = resourcePermission.indexOf(data)
        //       const tmp_array = resourcePermission
        //       tmp_array[tmp] = {...data,create:checked}
        //       updatePermissions([...tmp_array]);
        //     }}
        //   />
        // } 
        sortable>
      </Column>
      <Column align={'center'} field="delete" header="Supression"
        editor={(options: ColumnEditorOptions) => <InputSwitch checked={options.value} onChange={(e) => { console.log("approved", e); options.editorCallback?.(e.value) }} />}
        body={(data,options) => data.delete ? "Oui" : "Non"} 
        onCellEditComplete={onCellEditComplete}
        // body={(data) => <InputSwitch
        //   type="checkbox"
        //   id={`switch-delete`}
        //   name={`switch-delete`}
        //   role="switch"
        //   checked={data.delete}
        //   onChange={(e) => {
        //     const checked = e.target.value;
        //     console.log(data)
        //     console.log(resourcePermission.filter((subject)=>subject.subject!==data.subject && subject.role!==data.role));
        //     const tmp = resourcePermission.indexOf(data)
        //     const tmp_array = resourcePermission
        //     tmp_array[tmp] = {...data,delete:checked}
        //     updatePermissions([...tmp_array]);
        //   }}
        // />} 
        sortable></Column>
      <Column align={'center'} field="import" header="Import"
        editor={(options: ColumnEditorOptions) => <InputSwitch checked={options.value} onChange={(e) => { console.log("approved", e); options.editorCallback?.(e.value) }} />}
        body={(data,options) => data.import ? "Oui" : "Non"} 
        onCellEditComplete={onCellEditComplete}
        // body={(data) => <InputSwitch
        //   type="checkbox"
        //   id={`switch-import`}
        //   name={`switch-import`}
        //   role="switch"
        //   checked={data.import}
        //   onChange={(e) => {
        //     const checked = e.target.value;
        //     console.log(data)
        //     console.log(resourcePermission.filter((subject)=>subject.subject!==data.subject && subject.role!==data.role));
        //     const tmp = resourcePermission.indexOf(data)
        //     const tmp_array = resourcePermission
        //     tmp_array[tmp] = {...data,import:checked}
        //     updatePermissions([...tmp_array]);
        //   }}
        // />} 
        sortable></Column>
      <Column align={'center'} field="export" header="Export"
        editor={(options: ColumnEditorOptions) => <InputSwitch checked={options.value} onChange={(e) => { console.log("approved", e); options.editorCallback?.(e.value) }} />}
        body={(data, options) => data.export ? "Oui" : "Non"}
        onCellEditComplete={onCellEditComplete}
        // body={(data) => <InputSwitch
        //   type="checkbox"
        //   id={`switch-export`}
        //   name={`switch-export`}
        //   role="switch"
        //   checked={data.export}
        //   onChange={(e) => {
        //     const checked = e.target.value;
        //     console.log(data)
        //     console.log(resourcePermission.filter((subject)=>subject.subject!==data.subject && subject.role!==data.role));
        //     const tmp = resourcePermission.indexOf(data)
        //     const tmp_array = resourcePermission
        //     tmp_array[tmp] = {...data,export:checked}
        //     updatePermissions([...tmp_array]);
        //   }}
        // />} 
        sortable></Column>
      <Column align={'center'} field="print" header="Impression"
        editor={(options: ColumnEditorOptions) => <InputSwitch checked={options.value} onChange={(e) => { console.log("approved", e); options.editorCallback?.(e.value) }} />}
        body={(data, options) => data.print ? "Oui" : "Non"}
        onCellEditComplete={onCellEditComplete}
        // body={(data) => <InputSwitch
        //   type="checkbox"
        //   id={`switch-print`}
        //   name={`switch-print`}
        //   role="switch"
        //   checked={data.print}
        //   onChange={(e) => {
        //     const checked = e.target.value;
        //     console.log(data)
        //     console.log(resourcePermission.filter((subject)=>subject.subject!==data.subject && subject.role!==data.role));
        //     const tmp = resourcePermission.indexOf(data)
        //     const tmp_array = resourcePermission
        //     tmp_array[tmp] = {...data,print:checked}
        //     updatePermissions([...tmp_array]);
        //   }}
        // />} 
        sortable></Column>
      <Column rowEditor={true} headerStyle={{ width: '4rem' }} header={"Actions"} body={(data,options)=>actionBodyTemplate(data,options)}></Column>
    </DataTable>
  );
};

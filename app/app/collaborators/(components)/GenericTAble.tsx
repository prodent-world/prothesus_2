'use client'
import { DialogActions, DialogContent, DialogTitle, MenuItem, Stack } from '@mui/material';
import {
  MRT_EditActionButtons,
  MRT_RowData,
  MaterialReactTable,
  useMaterialReactTable,
  type MRT_ColumnDef
} from 'material-react-table';
import { MRT_Localization_FR } from 'material-react-table/locales/fr';
import { Button } from 'primereact/button';
import { ConfirmPopup, confirmPopup } from 'primereact/confirmpopup';
import { Tag } from 'primereact/tag';
import { Toast } from 'primereact/toast';
import { useMemo, useRef, useState } from 'react';
// import ReactJson from 'react-json-view';
// import { pdfjs } from 'react-pdf';
import parse from 'html-react-parser';
import { Editor } from '@tinymce/tinymce-react';
import { useRouter } from 'next/navigation';
// import 'react-pdf/dist/Page/AnnotationLayer.css';
// import 'react-pdf/dist/Page/TextLayer.css';
import { Dialog } from 'primereact/dialog';
import { createClient } from '@/utils/supabase/client';
import { Can } from '@/app/Can';
import { Card } from 'primereact/card';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { useAuth } from '@/layout/context/authcontext';
import { Users } from '@/types/schema';
//TODO make loading here

//If using TypeScript, define the shape of your data (optional, but recommended)
// interface GenericTableProps {
//   data_: any; 
//   isLoading?: boolean;
// }

export default function GenericTable<T extends MRT_RowData>(data_: { isLoading: any; mutate: any | null; data_: any, error: any, data_type: any | undefined, pagination: any }) {
  const supabase = createClient()
  const { user } = useAuth()
  const toast = useRef<any>(null);
  const { push } = useRouter();



  const [detailsDialogVisible, setDetailsDialogVisible] = useState(false);
  const [editVisible, setEditVisible] = useState(false);
  const [createVisible, setCreateVisible] = useState(false);



  const accept = () => {
    toast.current.show({ severity: 'info', summary: 'Confirmed', detail: 'You have accepted', life: 3000 });
  };

  const reject = () => {
    toast.current.show({ severity: 'warn', summary: 'Rejected', detail: 'You have rejected', life: 3000 });
  };




  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [rowActionEnabled, setRowActionEnabled] = useState(false);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const columns = useMemo<MRT_ColumnDef<T>[]>(
    () =>
      [
        {
          header: 'Rôle',
          accessorKey: 'role.role',
          id: 'role',
          Cell: ({ row }) => row.original.role?.role ?? '/',
          editVariant: 'select',
            muiEditTextFieldProps: {
              select: true,
              variant: 'outlined',
              children: ['prothesiste','super-prothesiste'].map((item)=> <MenuItem value={item}>{item}</MenuItem>),
              SelectProps: {
                // multiple: true,
                // value: formState.userRoles,
                // onChange: handleFieldChange
              }
              // error: !!validationErrors?.state,
              // helperText: validationErrors?.state,
            },
        },
        ...Object.entries(data_.data_type.properties)
        .filter(([key, value], index) => !['modified_by', 'created_by','laboratory_id' , 'clinic_id'].includes(key))
        .map(([key, value], index) => {

          if (key === "id") {
            return {
              header: data_.data_type.properties[key].title ?? key,
              accessorKey: key,
              id: key,
              Edit: () => null,
            }
          }
           if(key === "laboratory_id") {
            return {
              header: data_.data_type.properties[key].title ?? key,
              accessorKey: key,
              id: key,
              Cell: ({row }) => row.original.laboratory?.name ?? '/',
            }}
            if(key === "clinic_id") {
            return {
              header: data_.data_type.properties[key].title ?? key,
              accessorKey: key,
              id: key,
              Cell: ({row } ) => row.original.clinic?.name ?? '/',
            }}
           else {
            return {
              header: data_.data_type.properties[key].title ?? key,
              accessorKey: key,
              id: key,
              // Edit: () => null,
            }
          }
        }),
      ]

    ,
    [user?.app_metadata],
  );

  console.log("############## collaborators data from api ", data_)

  const table = useMaterialReactTable({
    columns,
    data: data_.data_ || [], //must be memoized or stable (useState, useMemo, defined outside of this component, etc.)
    rowCount: data_.data_?.length || 0,
    enableRowSelection: true, //enable some features
    enableColumnOrdering: true, //enable a feature for all columns
    enableGlobalFilter: true, //turn off a feature
    enableGrouping: true,
    enableRowActions: true,
    enableRowPinning: true,
    enableStickyHeader: true,
    enableStickyFooter: true,
    enableColumnPinning: true,
    enableColumnResizing: true,
    enableRowNumbers: true,
    // enableExpandAll: true,
    enableEditing: true,
    // enableExpanding: true,
    // manualPagination: true,

    initialState: {
      // pagination: { pageSize: 5, pageIndex: 1 },
      columnVisibility: { created_by: false, created: false, modfied_by: false, modified: false, modified_by: false, staff: false, assistants: false, id: false, document: false },
      density: 'comfortable',
      showGlobalFilter: true,
      sorting: [{ id: 'id', desc: false }],
    },
    state: {
      // pagination: data_.pagination.pagi,
      isLoading: data_.isLoading, //cell skeletons and loading overlay
      showProgressBars: data_.isLoading, //progress bars while refetching
      // isSaving: isSavingTodos, //progress bars and save button spinners
    },
    localization: MRT_Localization_FR,
    // onPaginationChange: onPaginationChange,
    displayColumnDefOptions: {
      'mrt-row-pin': {
        enableHiding: true,
      },
      'mrt-row-expand': {
        enableHiding: true,
      },
      'mrt-row-actions': {
        // header: 'Edit', //change "Actions" to "Edit"
        size: 140,
        enableHiding: true,
        grow: true


        //use a text button instead of a icon button
        // Cell: ({ row, table }) => (
        //   <Button onClick={() => table.setEditingRow(row)}>Edit Customer</Button>
        // ),
      },
      'mrt-row-numbers': {
        enableHiding: true, //now row numbers are hidable too
      },
    },
    defaultColumn: {
      grow: true,
      enableMultiSort: true,
    },
    editDisplayMode: 'modal',
    createDisplayMode: 'modal',
    onEditingRowSave: async ({ table, values }) => {

      const { id, created_at, ...updates } = values;
      const { data, error } = await supabase
        .from('laboratories')
        .upsert(values)
        .select();

      if (data) { toast.current.show({ severity: 'info', summary: 'Edition', detail: 'Enregistré', life: 3000 }); }
      if (error) {
        toast.current.show({ severity: 'warn', summary: 'Edition', detail: 'Erreur :', life: 3000 });
      }
      table.setEditingRow(null); //exit editing mode
    },
    onEditingRowCancel: () => {
      //clear any validation errors
      toast.current?.show({ severity: 'info', summary: 'Edition', detail: 'Annulation' });

    },
    onCreatingRowSave: async ({ table, values }) => {
      // TODO redesign database schema to easily insert the role
      console.log("onCreatingRowSave ---> ",values)
      const values_ = values as T
      const { id, role, ...updates } = values_;
      const clinic_or_lab = user?.app_metadata.laboratory || user?.app_metadata.clinic
      const clinic_or_lab_name = user?.app_metadata.laboratory_name || user?.app_metadata.clinic_name
      console.log("onCreatingRowSave ---> ",{...updates, [user?.app_metadata.laboratory ? 'laboratory_id':'clinic_id'] :clinic_or_lab})
      
      const { data, error } = await supabase.auth.signUp(
        {
          email: updates.email as string,
          password: '123456Abc@',
          options: {
            data: {
              first_name: updates.first_name,
              last_name:updates.last_name,
              userrole:role,
              role:role,
              email:updates.email,
              [user?.app_metadata.laboratory ? 'laboratory':'clinic'] :clinic_or_lab,
              [user?.app_metadata.laboratory ? 'laboratory_name':'clinic_name'] :clinic_or_lab_name
            }
          }
        }
      )
      
      
      // const { data:data_user, error:error_user } = await supabase.auth.admin.createUser({
      //   email: updates.email,
      //   password: 'password',
      //   app_metadata: { 
      //     firs_name: updates.firs_name,
      //     last_name:updates.last_name,
      //     userrole:role,
      //     role:role,
      //     email:updates.email,
      //     [user?.app_metadata.laboratory ? 'laboratory':'clinic'] :clinic_or_lab,
      //     [user?.app_metadata.laboratory ? 'laboratory_name':'clinic_name'] :clinic_or_lab_name
      //    }
      // })
      const { data :data_user_profile_create, error:error_user_profile_create, status } = await supabase
        .from('users_profiles')
        .insert({...updates,id:data.user?.id, [user?.app_metadata.laboratory ? 'laboratory_id':'clinic_id'] :clinic_or_lab})
        ;
        const { data :data_user_role, error:error_user_role, status :status_user_role } = await supabase
        .from('users_roles')
        .insert({user_id:data.user?.id, role:role})
        ;
      console.log("created user :", data)
      if (status === 201) { toast.current.show({ severity: 'info', summary: 'Ajout', detail: 'Labo créé', life: 3000 }); }
      if (error_user_profile_create) { toast.current.show({ severity: 'warn', summary: 'Ajout', detail: error_user_profile_create.message, life: 3000 }); }
      // table.setCreatingRow(null); //exit creating mode
      // data_.mutate('/test0/labs')
    },
    onCreatingRowCancel: () => {
      //clear any validation errors
      toast.current?.show({ severity: 'info', summary: 'Ajout', detail: 'Annulation' });
    },
    // muiCreateRowModalProps :({ row, table })=> ({
    //     title :"Ajouter un collaborateur",
    //     open: createVisible,
    //     sx :{
    //       backgroundColor: "var(--surface-card) !important",
    //     color: "var(--surface-900) !important",
    //     fontFamily: "var(--font-family)",
    //     fontFeatureSettings: "var(--font-feature-settings, normal)",
    //     }
    // }),
    //optionally customize modal content
    renderCreateRowDialogContent: ({ table, row, internalEditComponents }) => (
      <>
        <DialogTitle variant="h5">Ajouter un collaborateur</DialogTitle>
        <DialogContent
          sx={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
        >
          {internalEditComponents} {/* or render custom edit components here */}
        </DialogContent>
        <DialogActions>
          <MRT_EditActionButtons variant="icon" table={table} row={row} />
        </DialogActions>
      </>
    ),
    //optionally customize modal content
    renderEditRowDialogContent: ({ table, row, internalEditComponents }) => (
      <>
        <DialogTitle variant="h5">Modifier un collaborateur</DialogTitle>
        <DialogContent
          sx={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
        >
          {internalEditComponents} {/* or render custom edit components here */}
        </DialogContent>
        <DialogActions>
          <MRT_EditActionButtons variant="icon" table={table} row={row} />
        </DialogActions>
      </>
    ),
    muiEditRowDialogProps: ({ row, table }) => ({
      //optionally customize the dialog
      // about:"edit modal",
      title : 'Ajouter un collaborateur',
    
      open: editVisible || createVisible,
      sx: {
        '& .MuiPaper-root': {
          '& ::after':{
            borderBottom :'2px solid var(--primary-color)  !important'
          },
          '& fieldset':{
            borderColor :'var(--primary-color) !important',
            borderWidth:'2px !important'
          },
          '& input,label,div, input::placeholder':{
            color: "var(--surface-900) !important",
          },
          backgroundColor: "var(--surface-card) !important",
          color: "var(--surface-900) !important",
          fontFamily: "var(--font-family)",
          fontFeatureSettings: "var(--font-feature-settings, normal)",
          
        },
        // '& .MuiDialog-container': {
        //   display: 'none'
        // },
        // zIndex:table.getState().isFullScreen ? 1301: 1100
        

      }
    }),
    muiTablePaperProps: ({ table }) => ({
      //elevation: 0, //change the mui box shadow
      //customize paper styles
      className: "p-datatable-gridlines text-900 font-medium text-xl",
      classes: { root: 'p-datatable-gridlines text-900 font-medium text-xl' },

      sx: {
        height: `calc(100vh - 9rem)`,
        // height: `calc(100vh - 200px)`,
        // borderRadius: '0',
        // border: '1px dashed #e0e0e0',
        backgroundColor: "var(--surface-card)",
        fontFamily: "var(--font-family)",
        fontFeatureSettings: "var(--font-feature-settings, normal)",
        "& .MuiTablePagination-root ": {
          backgroundColor: "var(--surface-card) !important",
          fontFamily: "var(--font-family)",
          fontFeatureSettings: "var(--font-feature-settings, normal)",
          color: "var(--surface-900) !important",
        },
        "& .MuiSvgIcon-root": {
          color: "var(--surface-900) !important",
        },
        "& .MuiInputBase-input": {
          color: "var(--surface-900) !important",
        },
        "& .MuiTableSortLabel-root": {
          color: "var(--surface-900) !important",
        },
        // "& .MuiBox-root ": {
        //   backgroundColor: "var(--surface-card) !important",
        //   fontFamily: "var(--font-family)",
        //   fontFeatureSettings: "var(--font-feature-settings, normal)",
        //   color: "var(--surface-900) !important",
        // },
        "& .css-10gei56": {
          backgroundColor: "var(--surface-card) !important",
          fontFamily: "var(--font-family)",
          fontFeatureSettings: "var(--font-feature-settings, normal)",
          color: "var(--surface-900) !important",
        }, "& .css-8xn7hj": {
          backgroundColor: "var(--surface-card) !important",
          fontFamily: "var(--font-family)",
          fontFeatureSettings: "var(--font-feature-settings, normal)",
          color: "var(--surface-900) !important",
        },
        "& .MuiTableRow-root": { backgroundColor: "var(--surface-card)", }
      },
    }),
    muiTableFooterProps: {
      className: "p-datatable-gridlines text-900 font-medium text-xl",
      sx: {
        "& .MuiTableFooter-root": {
          backgroundColor: "var(--surface-card) !important",
        },
        backgroundColor: "var(--surface-card) !important",
        color: "var(--surface-900) !important",
        fontFamily: "var(--font-family)",
        fontFeatureSettings: "var(--font-feature-settings, normal)",
      },
    },
    muiTableContainerProps: ({ table }) => ({
      className: "p-datatable-gridlines text-900 font-medium text-xl",
      sx: {
        fontFamily: "var(--font-family)",
        fontFeatureSettings: "var(--font-feature-settings, normal)",
        // borderRadius: '0',
        // border: '1px dashed #e0e0e0',
        backgroundColor: "var(--surface-card)",
        height: table.getState().isFullScreen ? `calc(100vh)` : `calc(100vh - 9rem - ${table.refs.topToolbarRef.current?.offsetHeight}px - ${table.refs.bottomToolbarRef.current?.offsetHeight}px)`,
      },
    }),
    muiPaginationProps: {
      className: "p-datatable-gridlines text-900 font-medium text-xl",
      sx: {

        // borderRadius: '0',
        // border: '1px dashed #e0e0e0',
        backgroundColor: "var(--surface-card) !important",
        color: "var(--surface-900) !important",
        fontFamily: "var(--font-family)",
        fontFeatureSettings: "var(--font-feature-settings, normal)",
      },
    },
    muiTableHeadCellProps: {
      sx: {
        // borderRadius: '0',
        // border: '1px dashed #e0e0e0',
        backgroundColor: "var(--surface-card)",
        color: "var(--surface-900) !important",
        fontFamily: "var(--font-family)",
        fontFeatureSettings: "var(--font-feature-settings, normal)",
      },
    },
    muiTopToolbarProps: {
      className: "p-datatable-gridlines text-900 font-medium text-xl",
      sx: {
        fontFamily: "var(--font-family)",
        fontFeatureSettings: "var(--font-feature-settings, normal)",
        // borderRadius: '0',
        // border: '1px dashed #e0e0e0',
        backgroundColor: "var(--surface-card)",
        color: "var(--surface-900) !important"
      },

    },
    muiTableBodyProps: {
      className: "p-datatable-gridlines text-900 font-medium text-xl",
      sx: {
        fontFamily: "var(--font-family)",
        fontFeatureSettings: "var(--font-feature-settings, normal)",
        //stripe the rows, make odd rows a darker color
        '& tr:nth-of-type(odd) > td': {
          backgroundColor: 'var(--surface-card)',
          color: "var(--surface-900) !important",
          fontFamily: "var(--font-family)",
          fontFeatureSettings: "var(--font-feature-settings, normal)",
        },
        '& tr:nth-of-type(even) > td': {
          backgroundColor: 'var(--surface-border)',
          color: "var(--surface-900) !important",
          fontFamily: "var(--font-family)",
          fontFeatureSettings: "var(--font-feature-settings, normal)",
        },
      },
    },
    renderTopToolbarCustomActions: ({ table }) => (
      <Stack direction={"row"} spacing={1}>
        <Can I='create' a={"Collaborateurs"}>
          <Button
            icon="pi pi-plus"
            rounded
            // id="basic-button"
            aria-controls={open ? 'basic-menu' : undefined}
            aria-haspopup="true"
            aria-expanded={open ? 'true' : undefined}
            onClick={(event) => {
              table.setCreatingRow(true); setCreateVisible(true), console.log("creating row ...");
            }}
            size="small"
          />
        </Can>
        <Can I='delete' a={"Collaborateurs"}>
          <Button
            rounded
            disabled={table.getIsSomeRowsSelected()}
            // id="basic-button"
            aria-controls={open ? 'basic-menu' : undefined}
            aria-haspopup="true"
            aria-expanded={open ? 'true' : undefined}
            onClick={handleClick}
            icon="pi pi-trash"
            // style={{  borderRadius: '0', boxShadow: 'none', backgroundColor: 'transparent' }}
            size="small"
          />
        </Can>
        <Can I='export' a={"Collaborateurs"}>
          <Button icon="pi pi-file-pdf" rounded severity='danger' size="small"
            aria-label="edit" onClick={() => setRowActionEnabled(!rowActionEnabled)}>
          </Button>
          <Button icon="pi pi-file-excel" rounded severity='success' size="small"
            aria-label="edit" onClick={() => setRowActionEnabled(!rowActionEnabled)}>
          </Button>
        </Can>

      </Stack>
    ),
    // muiDetailPanelProps: () => ({
    //   className :'justify-content-center',
    //   sx: (theme) => ({
    //     backgroundColor:
    //       theme.palette.mode === 'dark'
    //         ? 'rgba(255,210,244,0.1)'
    //         : 'rgba(0,0,0,0.1)',
    //       alignContent:'center',
    //       alignItems:'center'
    //   }),
    // }),
    // renderDetailPanel: ({ row }) => <Card className='w-full'>
    //   <DataTable paginator rows={5} rowsPerPageOptions={[2, 5, 10, 25, 50, 70, 90, 120]} rowHover resizableColumns showHeaders stripedRows showGridlines scrollable value={row.original.prices} responsiveLayout="scroll" >
    //     {/* <Column align={'center'} field="case_id" header="Cas" sortable></Column> */}
    //     <Column field="act.act" header={`Soin (${row.original.prices?.length ?? 0})`} sortable></Column>
    //     <Column align={'center'} field="act.tooth_id" header="N° Dent" sortable></Column>
    //     <Column field="created_at" header="Date" body={(data, options) => new Date(data.created_at).toLocaleString('fr')} sortable></Column>
    //     <Column field="price" header="Tarif" body={(data,obtions)=> formatCurrency(data.price)} sortable></Column>
    //     <Column align={'center'} field="materiaux" header="Matériaux" body={(data) => <Tag severity={'warning'} value={data.materiaux}></Tag> } sortable></Column>
    //   </DataTable>
    // </Card>,
    renderRowActions: ({ cell, row, table }) => (
      // <Box sx={{ display: 'flex', gap: '1rem' }}>
      <span className="p-buttonset flex p-1">
        {/* <Button size='small' icon="pi pi-eye" onClick={() => { setPatientId(row.original.id); setDetailsDialogVisible(true) }} rounded outlined /> */}
        {/* push(`/missions/${row.original.id}`) */}
        <Can I='update' a={"Collaborateurs"}>
          <Button size='small' icon="pi pi-pencil" onClick={() => { table.setEditingRow(row); setEditVisible(true), console.log("editing row ..."); }} rounded outlined />
        </Can>
        <Can I='delete' a={"Collaborateurs"}>
          <Button size='small' icon="pi pi-trash" rounded outlined
            onClick={(event) => confirmPopup({
              target: event.currentTarget,
              message: 'Voulez-vous supprimer cette ligne?',
              icon: 'pi pi-info-circle',
              // defaultFocus: 'reject',
              acceptClassName: 'p-button-danger',
              acceptLabel: 'Oui',
              rejectLabel: 'Non',
              accept,
              reject
            })}
          />
          <ConfirmPopup />
        </Can>
      </span>
      // </Box>
    ),
    // mrtTheme: (theme) => ({
    //   baseBackgroundColor: "#1f2937",
    //   draggingBorderColor: theme.palette.secondary.main,
    // }),

  });
  // console.log(data_.isLoading)
  //note: you can also pass table options as props directly to <MaterialReactTable /> instead of using useMaterialReactTable
  //but the useMaterialReactTable hook will be the most recommended way to define table options
  return (<>
    <MaterialReactTable table={table} />
    <Toast ref={toast} />
    <Dialog maximizable dismissableMask visible={detailsDialogVisible} style={{ width: '70vw', zIndex: 1301 }} onHide={() => { if (!detailsDialogVisible) return; setDetailsDialogVisible(false); }}>
    </Dialog>
  </>);
}

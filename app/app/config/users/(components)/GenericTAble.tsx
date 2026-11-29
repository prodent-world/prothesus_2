'use client'
import { MenuItem, Stack } from '@mui/material';
import {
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
import parse from 'html-react-parser';
import { Editor } from '@tinymce/tinymce-react';
import { useRouter } from 'next/navigation';
// import 'react-pdf/dist/Page/AnnotationLayer.css';
// import 'react-pdf/dist/Page/TextLayer.css';
import { Dialog } from 'primereact/dialog';
import { createClient } from '@/utils/supabase/client';


//If using TypeScript, define the shape of your data (optional, but recommended)
// interface GenericTableProps {
//   data_: any; 
//   isLoading?: boolean;
// }

export default function GenericTable<T extends MRT_RowData>(data_: { isLoading: any; mutate: any | null; data_: any, extra_data: any, error: any, data_type: any | undefined, pagination: any }) {
  const supabase = createClient()
  const toast = useRef<any>(null);
  const { push } = useRouter();
  const [user_role,setUserRole] =useState('')

  const [visible, setVisible] = useState(false);
  const [patient_id, setPatientId] = useState(0);

  const [detailsDialogVisible, setDetailsDialogVisible] = useState(false);
  const [editVisible, setEditVisible] = useState(false);
  const [createVisible, setCreateVisible] = useState(false);
  function onPaginationChange(state: any) {
    console.log(data_.pagination);
    data_.pagination.set(state)
  };
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);


  const accept = () => {
    toast.current.show({ severity: 'info', summary: 'Confirmed', detail: 'You have accepted', life: 3000 });
  };

  const reject = () => {
    toast.current.show({ severity: 'warn', summary: 'Rejected', detail: 'You have rejected', life: 3000 });
  };

  function onDocumentLoadSuccess({ numPages }) {
    setNumPages(numPages);
    setPageNumber(1);
  }
  function changePage(offset: number) {
    setPageNumber(prevPageNumber => prevPageNumber + offset);
  }

  function previousPage() {
    changePage(-1);
  }

  function nextPage() {
    changePage(1);
  }
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [rowActionEnabled, setRowActionEnabled] = useState(false);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  console.log("############## EXTRA data from api ", data_.extra_data)
  const columns = useMemo<MRT_ColumnDef<T>[]>(
    () => {
      console.log("000000000000", [{ id: null, name: 'vide', "created_at": null }, ...data_.extra_data.clinics].map((clinic) => ({ value: clinic.id, label: clinic.name })))
      return [...Object.entries(data_.data_type.properties).filter(([key, value], index) => !['modified_by', 'role', 'email', 'created_by',].includes(key)).map(([key, value], index) => {

        if (data_.data_type.properties[key].format === 'date-time' || data_.data_type.properties[key].format === 'date') {

          return {
            accessorFn: (row) => new Date(row[key]),
            header: data_.data_type.properties[key].title ?? key,
            filterVariant: 'date',
            filterFn: 'lessThan',
            sortingFn: 'datetime',
            accessorKey: key,
            Cell: ({ cell }) => cell.getValue<Date>()?.toLocaleString('fr'),
            id: key,
            Edit: () => null,
          }
        }
        if (key === "clinic_id") {

          return {
            header: data_.data_type.properties[key].title ?? key,
            accessorKey: key,

            muiTableHeadCellProps: {
              align: 'center',
            },
            muiTableBodyCellProps: {
              align: 'center',
            },
            muiTableFooterCellProps: {
              align: 'center',
            },
            editSelectOptions: [{ id: null, name: 'vide', "created_at": null }, ...data_.extra_data.clinics].map((clinic) => ({ value: clinic.id, label: clinic.name })),
            muiEditTextFieldProps: ({ row }) => ({
              select: true,
              type: "select",
              variant: 'outlined',
              SelectProps: {
                displayEmpty: true
              },
              disabled : user_role!=='dentiste'
              // children: [...(data_.extra_data.clinics?.map((clinic) => <MenuItem value={clinic.id} key={clinic.id}>{clinic.name}</MenuItem>)), ...[''].map((lab) => <MenuItem value={null} key={0}>{"-"}</MenuItem>)]
            }),
            id: key,
            Cell: ({ cell, row }) => row.original.clinic?.name
          }
        }
        if (key === "laboratory_id") {
          return {
            header: data_.data_type.properties[key].title ?? key,
            accessorKey: key,
            muiTableHeadCellProps: {
              align: 'center',
            },
            muiTableBodyCellProps: {
              align: 'center',
            },
            muiTableFooterCellProps: {
              align: 'center',
            },
            editSelectOptions: [{ id: null, name: 'vide', "created_at": null }, ...data_.extra_data.labs].map((lab) => ({ value: lab.id, label: lab.name })),
            muiEditTextFieldProps: ({ row }) => ({
              type: "select",
              select: true,
              variant: 'outlined',
             
              SelectProps: {
                displayEmpty: true,
              },
               disabled : user_role==='dentiste',
              // children: [...(data_.extra_data.labs?.map((lab) => <MenuItem value={lab.id} key={lab.id}>{lab.name}</MenuItem>)), ...[''].map((lab) => <MenuItem value={null} key={0}>{"-"}</MenuItem>)]
            }),
            id: key,
            Cell: ({ cell, row }) => row.original.laboratory?.name
          }
        }
        if (key === "id") return {
          header: data_.data_type.properties[key].title ?? key,
          accessorKey: key,

          id: key,
          Edit: () => null,
        };
        else
          return {
            header: data_.data_type.properties[key].title ?? key,
            accessorKey: key,
            id: key,
            // Edit: () => null,
          };


      }),
      {
        header: 'Rôle',
        accessorFn: (row)=> row.role?.role,
        id: 'role',
        muiTableBodyCellProps: {
          align: 'center',
        },
        Cell: ({ row, cell }) => <Tag
          key={row.original?.id + row.original.role?.user_id}
          severity={
            row.original.role?.role.includes( 'dentiste') ? 'success' : 'info'
          }
          value={row.original.role?.role}
        ></Tag>,
        editSelectOptions: [{ id: 1, role: 'dentiste' }, { id: 2, role: 'prothesiste' },{ id: 3, role: 'super-prothesiste' },{ id: 2, role: 'super-dentiste' }].map((role) => ({ value: role.role, label: role.role })),
        muiEditTextFieldProps: ({ row }) => ({
          onChange: (event) => {
            const value = event.target.value;
            console.log(value)
            setUserRole(value)
            value==="dentiste" ? row._valuesCache.laboratory_id = null :row._valuesCache.clinic_id = null
            //validation logic
            // if (!value) {
            //   setValidationErrors((prev) => ({ ...prev, age: 'Age is required' }));
            // } else if (value < 18) {
            //   setValidationErrors({
            //     ...validationErrors,
            //     age: 'Age must be 18 or older',
            //   });
            // } else {
            //   delete validationErrors.age;
            //   setValidationErrors({ ...validationErrors });
            // }
          },
          type: "select",
          select: true,
          variant: 'outlined',
          SelectProps: {
            displayEmpty: true,
            // multiple: true
          },
          // disabled : row.original.clinic_id !==null,
        }),
        // Edit: () => null,
      }, {
        header: "Email",
        accessorKey: "email",
        muiEditTextFieldProps:{
          type:"email",
          required: true,

        },
        id: "email",
        // Edit: () => null,
      }
      ].reverse()
    }
    ,
    [data_.extra_data.clinics, data_.extra_data.labs,user_role],
  );

  console.log("############## data from api ", data_)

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
    enableExpandAll: true,
    enableEditing: true,
    enableExpanding: true,
    //manualPagination: true,

    initialState: {
      //pagination: data_.pagination,
      columnVisibility: { created_by: false, created: false, modfied_by: false, modified: false, modified_by: false },
      density: 'compact',
      showGlobalFilter: true,
      sorting: [{ id: 'id', desc: false }],
    },
    state: {
      //pagination: data_.pagination,
      isLoading: data_.isLoading, //cell skeletons and loading overlay
      //showProgressBars: isLoading, //progress bars while refetching
      // isSaving: isSavingTodos, //progress bars and save button spinners
    },
    localization: MRT_Localization_FR,
    //onPaginationChange: onPaginationChange,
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
      const {role, created_at, ...updates } = values;
      console.log(values,updates)

      const { data, error, status } = await supabase
        .from('users_profiles')
        .upsert({...updates})
        .select();
      if (status === 201 || status === 200) {
        const { data, error:error_role, status:status_role } = await supabase
        .from('users_roles')
        .upsert({role:role,user_id:updates.id},{onConflict:'user_id'})
        .select();
        if (status_role === 201 || status_role === 200) {toast.current.show({ severity: 'info', summary: 'Edition', detail: 'Rôle modifié', life: 3000 });}
        toast.current.show({ severity: 'info', summary: 'Edition', detail: 'Profile modifié', life: 3000 });
        //exit editing mode
        table.setEditingRow(null);
      }
      if (error) {
        toast.current.show({ severity: 'error', summary: 'Edition', detail: 'Erreur :', life: 3000 });
      }
    },
    onEditingRowCancel: () => {
      //clear any validation errors
      toast.current?.show({ severity: 'warn', summary: 'Edition', detail: 'Annulation' });
    },
    onCreatingRowSave: async ({ table, values }) => {
      const values_ = values as T
      const { role,id,created_at, ...updates } = values_;
      const { data, error, status } = await supabase
        .from('users_profiles')
        .insert(updates)
        ;
      console.log("created patient :", status)
      if (status === 201) {
        toast.current.show({ severity: 'info', summary: 'Ajout', detail: 'Patient créé', life: 3000 });
        table.setCreatingRow(null); //exit creating mode
        data_.mutate('/test0/users');
      }
      if (error) {
        toast.current.show({ severity: 'error', summary: 'Ajout', detail: 'Erreur', life: 3000 });
      }
    },
    onCreatingRowCancel: () => {
      //clear any validation errors
      toast.current?.show({ severity: 'warn', summary: 'Ajout', detail: 'Annulation' });
    },
    // muiEditRowDialogProps: ({ row, table }) => ({
    //   //optionally customize the dialog
    //   // about:"edit modal",
    //   open: editVisible || createVisible,
    //   sx: {
    //     '& .MuiDialog-root': {
    //       display: 'none'
    //     },
    //     '& .MuiDialog-container': {
    //       display: 'none'
    //     },
    //     zIndex:table.getState().isFullScreen ? 1301: 1100

    //   }
    // }),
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
        
        "& .MuiTableRow-root" :{backgroundColor: "var(--surface-card)",}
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
        height: table.getState().isFullScreen ? `calc(100vh)` : `calc(100vh - 9rem - ${table.refs.topToolbarRef.current?.offsetHeight}px - ${table.refs.bottomToolbarRef.current?.offsetHeight}px)`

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
        {/* <SpeedDial
          direction='down'
          ariaLabel="SpeedDial basic example"
          sx={{ zIndex: 30 }}
          icon={<Image src={'/images/parking/pdf.png'} alt={'PDF ICON'} width={32} height={32} />}
        >
          <SpeedDialAction
            className="text-black dark:!text-bodydark1 border-stroke bg-bodydark dark:border-strokedark dark:bg-bodydark "
            onClick={() => { handleClose(); handleExportRows(table.getRowModel().rows); }} tooltipTitle={"Exporter toutes les lignes"}></SpeedDialAction>
          <SpeedDialAction
            className="text-black dark:!text-bodydark1 border-stroke bg-bodydark dark:border-strokedark dark:bg-bodydark "
            onClick={() => { handleClose(); handleExportRows(table.getRowModel().rows); }} tooltipTitle={"Exporter les lignes de la Page"}></SpeedDialAction>
          <SpeedDialAction
            className="text-black dark:!text-bodydark1 border-stroke bg-bodydark dark:border-strokedark dark:bg-bodydark "
            onClick={() => { handleClose(); handleExportRows(table.getRowModel().rows); }} tooltipTitle={"Exporter les lignes selectionnées"}></SpeedDialAction>
        </SpeedDial> */}
        {/* <Tooltip title="Exporter PDF"> */}
        <Button
          icon="pi pi-plus"
          rounded
          // id="basic-button"
          aria-controls={open ? 'basic-menu' : undefined}
          aria-haspopup="true"
          aria-expanded={open ? 'true' : undefined}
          onClick={(event) => {
            setUserRole("")
            table.setCreatingRow(true); setCreateVisible(true), console.log("creating row ...");
          }}

          size="small"
        >
        </Button>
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
        >
        </Button>
        <Button icon="pi pi-bell" rounded color={rowActionEnabled ? "secondary" : "primary"} size="small"
          aria-label="edit" onClick={() => setRowActionEnabled(!rowActionEnabled)}>
        </Button>


      </Stack>
      // <Menu
      //   sx={{
      //     display: 'flex',
      //     gap: '16px',
      //     padding: '8px',
      //     flexWrap: 'wrap',
      //   }} open={true}      >
      //   <Button
      //     disabled={table.getPrePaginationRowModel().rows.length === 0}
      //     //export all rows, including from the next page, (still respects filtering and sorting)
      //     onClick={() =>
      //       handleExportRows(table.getRowModel().rows)
      //     }
      //     startIcon={<FileDownloadIcon />}
      //   >
      //     Exporter toutes les lignes
      //   </Button>
      //   <Button
      //     disabled={table.getRowModel().rows.length === 0}
      //     //export all rows as seen on the screen (respects pagination, sorting, filtering, etc.)
      //     onClick={() => handleExportRows(table.getRowModel().rows)}
      //     startIcon={<PictureAsPdf />}
      //   >
      //     Exporter les lignes de la Page
      //   </Button>
      //   <Button
      //     disabled={
      //       !table.getIsSomeRowsSelected() && !table.getIsAllRowsSelected()
      //     }
      //     //only export selected rows
      //     onClick={() => handleExportRows(table.getSelectedRowModel().rows)}
      //     startIcon={<FileDownloadIcon />}
      //   >
      //     Exporter les lignes selectionnées
      //   </Button>
      // </Menu>
    ),
    muiDetailPanelProps: () => ({
      sx: (theme) => ({
        backgroundColor:
          theme.palette.mode === 'dark'
            ? 'rgba(255,210,244,0.1)'
            : 'rgba(0,0,0,0.1)',
      }),
    }),
    // renderCreateRowDialogContent:  CaseEditForm,
    // renderEditRowDialogContent: CaseEditForm,
    // renderDetailPanel: ({ row }) =>  

    //         (
    //           <Box
    //             sx={{
    //               display: 'grid',
    //               margin: 'auto',
    //               //gridTemplateColumns: '1fr 1fr',
    //               width: '100vw',
    //             }}
    //           >
    //             <TabView>

    //               <TabPanel header={data_.data_type.properties["staff"].title} leftIcon="pi pi-user mr-2">

    //               {row.original.staff && row.original.staff.staff  ? <ul>{row.original.staff.staff.map((user, idx) => <a key={user.email + row.original.code} href={"mailto:" + user.email}><li>{user.last_name} {user.first_name}</li></a>)}</ul> : "No Data"}
    //               </TabPanel>
    //               <TabPanel header={"Assistants"} rightIcon="pi pi-user ml-2">

    //                 {row.original.staff && row.original.staff.assistants  ? <ul>{row.original.staff.assistants.map((user, idx) => <a key={user.email + row.original.code} href={"mailto:" + user.email}><li>{user.last_name} {user.first_name}</li></a>)}</ul>: "No Data"}

    //               </TabPanel>
    //               <TabPanel header="Lettre" leftIcon="pi pi-file-word mr-2" rightIcon="pi pi-file-pdf ml-2">
    //                 <Button icon="pi pi-check" rounded onClick={() => setVisible(true)} disabled={row.original.document === null} />
    //                 <Sidebar key={row.original.id} header={<h2>Lettre de mission : {row.original.code}</h2>} visible={visible} onHide={() => setVisible(false)} className="w-full md:w-9 lg:w-8">

    //                   <div className="flex flex-column	align-items-center justify-content-center gap-1">
    //                     {row.original.document !== null ?
    //                       <Document
    //                         file={row.original.document}
    //                         onLoadSuccess={onDocumentLoadSuccess}
    //                       >
    //                         <Page pageNumber={pageNumber} />
    //                       </Document> : <p>No Document</p>}
    //                     <div className='flex flex-column	align-items-center justify-content-center gap-1' >
    //                       <p>
    //                         Page {pageNumber || (numPages ? 1 : '--')} of {numPages || '--'}
    //                       </p>
    //                       <div className='flex flex-row	align-items-center justify-content-center gap-1' >
    //                         <Button
    //                           type="button"
    //                           disabled={pageNumber <= 1}
    //                           onClick={previousPage}
    //                         >
    //                           Previous
    //                         </Button>
    //                         <Button
    //                           type="button"
    //                           disabled={pageNumber >= numPages}
    //                           onClick={nextPage}
    //                         >
    //                           Next
    //                         </Button>
    //                       </div>
    //                     </div>
    //                   </div>
    //                 </Sidebar>
    //               </TabPanel>          </TabView>
    //           </Box >
    //         ) ,
    renderRowActions: ({ cell, row, table }) => (
      // <Box sx={{ display: 'flex', gap: '1rem' }}>
      <span className="p-buttonset flex p-1">
        <Button size='small' icon="pi pi-eye" onClick={() => { setPatientId(row.original.id); setDetailsDialogVisible(true) }} rounded outlined />
        {/* push(`/missions/${row.original.id}`) */}
        <Button size='small' icon="pi pi-pencil" onClick={() => { 
                     setUserRole(row.original.role?.role || "");
            console.log(row.original.role?.role); table.setEditingRow(row); setEditVisible(true), console.log("editing row ..."); }} rounded outlined />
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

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
import { useEffect, useMemo, useRef, useState } from 'react';
// import ReactJson from 'react-json-view';
import { pdfjs } from 'react-pdf';
import parse from 'html-react-parser';
import { Editor } from '@tinymce/tinymce-react';
import { useRouter } from 'next/navigation';
// import 'react-pdf/dist/Page/AnnotationLayer.css';
// import 'react-pdf/dist/Page/TextLayer.css';
import { Dialog } from 'primereact/dialog';
import { createClient } from '@/utils/supabase/client';
import { Image } from 'primereact/image';
import { Can } from '@/app/Can';
import { AuthSession } from '@supabase/supabase-js';
import { ConfirmDialog, confirmDialog } from 'primereact/confirmdialog';
//TODO make loading here

//If using TypeScript, define the shape of your data (optional, but recommended)
// interface GenericTableProps {
//   data_: any; 
//   isLoading?: boolean;
// }

export default function GenericTablePrices<T extends MRT_RowData>(data_: { isLoading: any; mutate: any | null; data_: any, error: any, extra: any, data_type: any | undefined, pagination: any }) {
  const supabase = createClient()
  const [supaSession, setSupaSession] = useState<AuthSession | null>(null);
  const toast = useRef<any>(null);
  const { push } = useRouter();
  useEffect(() => {
    const getSession = async () => {
      const { data, error } = await supabase.auth.getSession()
      if (data.session) {
        setSupaSession(data.session)
        console.log("~~~~~~~~~~~~~~~~~~~~~~~~~@@@@@@@@", data.session)
      }
    }
    getSession()
  }, [])
  const [visible, setVisible] = useState(false);
  const [patient_id, setPatientId] = useState(0);

  const [detailsDialogVisible, setDetailsDialogVisible] = useState(false);
  // const [editVisible, setEditVisible] = useState(false);
  // const [createVisible, setCreateVisible] = useState(false);
  // function onPaginationChange(state: any) {
  //   console.log(data_.pagination);
  //   data_.pagination.set(state)
  // };
  const [numPages, setNumPages] = useState<number | null>(null);
  const [pageNumber, setPageNumber] = useState(1);




  function onDocumentLoadSuccess({ numPages }: { numPages: number | null }) {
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
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>,data) => {
    // console.log(data)
    // setAnchorEl(event.currentTarget);
    confirmDialog({
      message: `Voulez vous supprimer les enregistrements ?`,
      acceptClassName: 'p-button-danger',
      accept:async ()=>{
        const { status } = await supabase.from('cases_acts_prices').delete().in('id', data.rows.map((row)=>row.original.id));
                (status === 204) ?
                  toast.current?.show({ severity: 'info', summary: 'Suppression Tarif', detail: 'Tarif supprimé', life: 3000 })
                  :
                  toast.current?.show({ severity: 'error', summary: 'Suppression Tarif', detail: 'Erreur lors de la suppression', life: 3000 });
      table.resetRowSelection()
      data_.mutate('/test0/cases_acts_prices')
      },
      reject:()=>{},

    }).show()
  };
  console.log(data_)
  const columns = useMemo<MRT_ColumnDef<T>[]>(
    () =>
      Object.entries(data_.data_type.properties).filter(([key, value], index) => !['modified_by', 'created_by', 'created_at'].includes(key)).map(([key, value], index) => {
        if (['report', 'content', 'note', 'order', 'comment', 'description'].includes(key)) {
          return {
            header: data_.data_type.properties[key].title ?? key,
            accessorKey: key,
            id: key,
            Cell: ({ cell }) => { if (["description", "content", "report"].includes(key)) return null; else return <div>{parse(cell.getValue<string>())}</div> },
            Edit: ({ cell, column, row, table }) => {
              return <Editor
                initialValue={row.original[key]}
                tinymceScriptSrc="http://localhost:3000/tinymce/tinymce.min.js"
                apiKey='none'
                init={{
                  height: 500,
                  menubar: true,
                  plugins: [
                    'advlist', 'autolink', 'lists', 'link', 'image', 'charmap', 'print', 'preview', 'anchor',
                    'searchreplace', 'visualblocks', 'code', 'fullscreen',
                    'insertdatetime', 'media', 'table', 'paste', 'code', 'help', 'wordcount'
                  ],
                  toolbar:
                    'undo redo | formatselect | bold italic backcolor | \
                        alignleft aligncenter alignright alignjustify | \
                        bullist numlist outdent indent | removeformat | help |visualblocks code fullscreen'
                }}
              />
                ;
            },
          }
        }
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
            id: key,
            Edit: () => null,
            Cell: ({ cell, row }) => row.original.laboratory?.name
          }
        }
        if (key === "tooth_id") {

          return {
            header: "Dent",
            accessorKey: "act.tooth_id",
            muiTableHeadCellProps: {
              align: 'center',
            },
            muiTableBodyCellProps: {
              align: 'center',
            },
            muiTableFooterCellProps: {
              align: 'center',
            },
            id: key,
            
            muiEditTextFieldProps: {
              
              helperText : 'Laisser vide pour appliquer le tarif saisi pour toute les dents, sinon le tarif sera appliqué à la dent séléctionnée',
              select: true,

              children: data_.extra.acts_data?.filter((act) => act.act_id === 5).map((act) => <MenuItem value={act.tooth_id}>{act.tooth_id}</MenuItem>)
            },
            editVariant: 'select',

            // editSelectOptions : data_.extra.acts_data.map((act)=>{return {code:act.act_id,name:act.act}})
            Cell: ({ cell, row }) => <Stack direction={'row'} spacing={2} alignContent={'center'} alignItems={'center'}>
              <Image preview height={'36px'} src={`https://clfksdrdwporqkvjweas.supabase.co/storage/v1/object/public/tooths/${row.original.act?.tooth_id || 0}_${row.original.act?.act_id || 0}.jpg`} />
              <span>{row.original.act?.tooth_id || 0}</span>
            </Stack>

          }
        }
        if (key === "act_id") {

          return {
            header: "Soin",
            accessorKey: "act.act",
            muiTableHeadCellProps: {
              align: 'center',
            },
            muiTableBodyCellProps: {
              align: 'center',
            },
            muiTableFooterCellProps: {
              align: 'center',
            },
            id: key,
            muiEditTextFieldProps: {
              select: true,

              children: data_.extra.acts_data?.filter((act) => act.tooth_id === 11).map((act) => <MenuItem value={act.act}>{act.act}</MenuItem>)
            },
            editVariant: 'select',

            // editSelectOptions : data_.extra.acts_data.map((act)=>{return {code:act.act_id,name:act.act}})
            //  Cell: ({ cell, row }) => row.original.act.act

          }
        }
        if (key === "materiaux") {

          return {
            header: "Matériaux",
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
            id: key,
            muiEditTextFieldProps: {
              select: true,
              children: data_.extra.configs_data?.find((cfg) => cfg.name === "materials").config.map((mat) => <MenuItem value={mat}>{mat}</MenuItem>)
            },
            editVariant: 'select',

            // editSelectOptions : data_.extra.acts_data.map((act)=>{return {code:act.act_id,name:act.act}})
            // Cell: ({ cell, row }) => {}

          }
        }

        if (data_.data_type.properties[key]['$ref'] && data_.data_type.properties[key]['$ref'].enum) {
          console.log("#######enum##########", key, value)
          return {
            header: data_.data_type.properties[key].title ?? key,
            // accessorFn: (originalRow) =>originalRow[key].length >0 ? originalRow[key].reduce(function (acc, obj) { return acc + obj.username+" ,"; }, ""):"",
            accessorKey: key,
            id: key,
            Cell: ({ cell, row }) => cell.row.original[key],
            editSelectOptions: data_.data_type.properties[key]['$ref'].enum,
            muiEditTextFieldProps: {
              select: true,
              variant: 'outlined',
              children: data_.data_type.properties[key]['$ref'].enum,
              SelectProps: {
                // multiple: true,
                // value: formState.userRoles,
                // onChange: handleFieldChange
              }
              // error: !!validationErrors?.state,
              // helperText: validationErrors?.state,
            },
          }
        }
        else {
          if (key === "id") return {
            header: data_.data_type.properties[key].title ?? key,
            accessorKey: key,
            id: key,
            Edit: () => null,
          }; else
            return {
              header: data_.data_type.properties[key].title ?? key,
              accessorKey: key,
              id: key,
            };

        }
      })
    ,
    [data_],
  );

  console.log("############## data from api ", data_)

  const table = useMaterialReactTable({
    columns,
    data: data_?.data_ ?? [], //must be memoized or stable (useState, useMemo, defined outside of this component, etc.)
    rowCount: data_.data_?.length ?? 0,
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
    enableSelectAll:true,
    selectAllMode:'all',
    enableExpandAll: true,
    enableEditing: true,
    enableExpanding: true,
    // manualPagination: true,
    enableRowVirtualization: true,
    initialState: {
      // pagination: { pageSize: 5, pageIndex: 1 },
      columnVisibility: { created_by: false, created: false, modfied_by: false, modified: false, modified_by: false, staff: false, assistants: false, id: false, document: false },
      density: 'compact',
      showGlobalFilter: true,
      // sorting: [{ id: 'id', desc: false }],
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
    onEditingRowSave: async ({ table, values, row }) => {

      const { id, created_at, ...updates } = values;
      console.log("onEditingRowSave", values, row.original)
      const { tooth_id, act_id, ...rest } = values;
      let updates_ = { ...rest, act_id: data_.extra.acts_data.find((act) => act.tooth_id === tooth_id && act.act === act_id)?.id }
      const { data, error, status } = await supabase
        .from('cases_acts_prices')
        .update({ ...updates_, laboratory_id: row.original.laboratory_id, id: row.original.id }).match({ id: row.original.id })
        .select();

      console.log("updated cases_acts_prices :", status)
      if (status === 200) { toast.current.show({ severity: 'success', summary: 'Edition', detail: 'Tarif modifié', life: 3000 }); }
      if (error) { toast.current.show({ severity: 'error', summary: 'Edition', detail: 'Erreur', life: 3000 }); }
      table.setEditingRow(null); //exit editing mode
    },
    onEditingRowCancel: () => {
      //clear any validation errors
      toast.current?.show({ severity: 'info', summary: 'Edition', detail: 'Annulation' });

    },
    onCreatingRowSave: async ({ table, values }) => {
      const values_ = values as T
      const { id, tooth_id, act_id, ...rest } = values;
      if (!tooth_id) {
        let updates_ = data_.extra.acts_data?.filter((act) => act.act_id === 5).map((act) => act.tooth_id).map((tooth_id_: number) => ({ ...rest, act_id: data_.extra.acts_data.find((act) => act.tooth_id === tooth_id_ && act.act === act_id)?.id, laboratory_id: supaSession?.user.app_metadata.laboratory }))
        console.log("Bulk insert prices for all teeth", updates_)
        const { data, error, status } = await supabase
          .from('cases_acts_prices')
          //TODO
          .upsert(updates_)
          ;
        console.log("created cases_acts_prices bulk :", status)
        if (status === 201) { toast.current.show({ severity: 'info', summary: 'Ajout', detail: 'Tarifs créés', life: 3000 }); table.setCreatingRow(null); }
        if (error) { toast.current.show({ severity: 'error', summary: 'Ajout', detail: 'Erreur', life: 3000 }); }
      }
      else {
        let updates_ = { ...rest, act_id: data_.extra.acts_data.find((act) => act.tooth_id === tooth_id && act.act === act_id)?.id, laboratory_id: supaSession?.user.app_metadata.laboratory }
        const { data, error, status } = await supabase
          .from('cases_acts_prices')
          //TODO
          .insert(updates_)
          ;
        console.log("created cases_acts_prices :", status)
        if (status === 201) { toast.current.show({ severity: 'info', summary: 'Ajout', detail: 'Tarif créé', life: 3000 }); table.setCreatingRow(null); }
        if (error) { toast.current.show({ severity: 'error', summary: 'Ajout', detail: 'Erreur', life: 3000 }); }
      }

      data_.mutate('/test0/cases_acts_prices')
    },
    onCreatingRowCancel: () => {
      //clear any validation errors
      toast.current?.show({ severity: 'info', summary: 'Ajout', detail: 'Annulation' });
    },
    muiEditRowDialogProps: {
      //optionally customize the dialog
      // about:"edit modal",
      sx: {
        // '& .MuiDialog-root': {
        //   display: 'none'
        // },
        '& .MuiDialog-paperWidthXs': {
          backgroundColor: "var(--surface-card)",
          fontFamily: "var(--font-family)",
          fontFeatureSettings: "var(--font-feature-settings, normal)",
          color: "var(--surface-900) !important",
          '& input, .MuiInputBase-root, label': {
            color: "var(--surface-900) !important",

          },
          '& .css-12rx9mv-MuiInputBase-root-MuiInput-root::after ': {
            borderColor: 'var(--primary-color)'
          },
          '& .MuiPopover-paper': {
            backgroundColor: "var(--surface-card)",

          }
        },
        // zIndex:table.getState().isFullScreen ? 1301: 1100

      }
    },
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
          padding: 0,
          top: 6,
          "& .MuiInputLabel-root": {
            color: "var(--surface-900) !important",
          }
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
        },
        "& .css-8xn7hj": {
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
          backgroundColor: 'var(--surface-ground)',
          color: "var(--surface-900) !important",
          fontFamily: "var(--font-family)",
          fontFeatureSettings: "var(--font-feature-settings, normal)",
        },
      },
    },
    renderTopToolbarCustomActions: ({ table }) => (
      <Stack direction={"row"} spacing={1}>
        <Can I='create' a={'Tarifs des travaux'}>
          <Button
            icon="pi pi-plus"
            rounded
            // id="basic-button"
            aria-controls={open ? 'basic-menu' : undefined}
            aria-haspopup="true"
            aria-expanded={open ? 'true' : undefined}
            onClick={(event) => {
              table.setCreatingRow(true); console.log("creating row ...");
            }}
            size="small"
          />
        </Can>
        <Can I='delete' a={'Tarifs des travaux'}>
          <Button
            rounded
            disabled={(!table.getIsAllRowsSelected() && !table.getIsSomeRowsSelected()) }
            // id="basic-button"
            aria-controls={open ? 'basic-menu' : undefined}
            aria-haspopup="true"
            aria-expanded={open ? 'true' : undefined}
            onClick={(e)=>handleClick(e,table.getSelectedRowModel())}
            icon="pi pi-trash"
            // style={{  borderRadius: '0', boxShadow: 'none', backgroundColor: 'transparent' }}
            size="small"
          />
        </Can>
        <Can I='export' a={'Tarifs des travaux'}>
          <Button icon="pi pi-file-pdf" rounded severity='danger' size="small"
            aria-label="edit" onClick={() => setRowActionEnabled(!rowActionEnabled)}
          />
          <Button icon="pi pi-file-excel" rounded severity='success' size="small"
            aria-label="edit" onClick={() => setRowActionEnabled(!rowActionEnabled)}
          />
        </Can>
      </Stack>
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
      <span className="p-buttonset flex p-1">
        <Can I='update' a={'Tarifs des travaux'}>
          <Button size='small' icon="pi pi-pencil" onClick={() => { table.setEditingRow(row); console.log("editing row ..."); }} rounded outlined />
        </Can>
        <Can I='delete' a={'Tarifs des travaux'}>
          <Button size='small' icon="pi pi-trash" rounded outlined
            onClick={(event) => confirmPopup({
              target: event.currentTarget,
              message: 'Voulez-vous supprimer cette ligne?',
              icon: 'pi pi-info-circle',
              // defaultFocus: 'reject',
              acceptClassName: 'p-button-danger',
              acceptLabel: 'Oui',
              rejectLabel: 'Non',
              accept: async () => {
                const { status } = await supabase.from('cases_acts_prices').delete().eq('id', row.original.id);
                (status === 204) ?
                  toast.current?.show({ severity: 'info', summary: 'Suppression Tarif', detail: 'Tarif supprimé', life: 3000 })
                  :
                  toast.current?.show({ severity: 'error', summary: 'Suppression Tarif', detail: 'Erreur lors de la suppression', life: 3000 });
                  data_.mutate('/test0/cases_acts_prices')
                },
              reject: () => {
                // toast.current?.show({ severity: 'info', summary: 'Confirmed', detail: 'You have accepted', life: 3000 });

              }
            })}
          />

        </Can>
      </span>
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
    <ConfirmPopup />
    <ConfirmDialog />
  </>);
}

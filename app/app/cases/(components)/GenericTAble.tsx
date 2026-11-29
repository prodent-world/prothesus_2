'use client'
import { Stack } from '@mui/material';
import dayjs from "dayjs";
import {
  MRT_Row,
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
import { useContext, useEffect, useMemo, useRef, useState } from 'react';
// import ReactJson from 'react-json-view';
import parse from 'html-react-parser';
import { Editor } from '@tinymce/tinymce-react';
import { useRouter } from 'next/navigation';
// import 'react-pdf/dist/Page/AnnotationLayer.css';
// import 'react-pdf/dist/Page/TextLayer.css';
import CaseEditForm from './editForm';
import { Dialog } from 'primereact/dialog';
import CaseDetails from '../[case_id]/page';
import { createClient } from '@/utils/supabase/client';
import { faMoneyBill, faXmark, faCheck, faCheckCircle, faXmarkCircle, faXmarksLines, faCheckSquare, faXmarkSquare } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { getPagination } from '@/utils/supabase/range';
import CaseEditFormSplitted from './editFormSplitted';
import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import { Card } from 'primereact/card';
import { Session } from 'inspector';
import { AuthSession } from '@supabase/supabase-js';
import { Badge } from 'primereact/badge';
import { Tooltip } from 'primereact/tooltip';
import { Dropdown } from 'primereact/dropdown';
import { useSWRConfig } from 'swr';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { Can } from '@/app/Can';
import jsPDF from 'jspdf'; //or use your library of choice here
import autoTable, { RowInput } from 'jspdf-autotable';
import { mkConfig, generateCsv, download } from 'export-to-csv'; //or use your library of choice here
import { elements } from 'chart.js';
import { create } from 'domain';
import InvoicePageEdit from '../../invoice/page';
import { initialCaseInvoice, initialInvoice } from '../../invoice/data/initialData';
import ability from '@/app/ability';
import { $Cases, Cases } from '@/types/schema';
import { Menu } from 'primereact/menu';
import { ButtonGroup } from 'primereact/buttongroup';
import InvoiceCasesPage from '../../invoice/components/InvoiceCasesPage';
import { ToastContext } from '@/layout/context/toastcontext';

//TODO make loading here

//If using TypeScript, define the shape of your data (optional, but recommended)
// interface GenericTableProps {
//   data_: any; 
//   isLoading?: boolean;
// }

export default function GenericTable<T extends MRT_RowData>(data_: { isLoading: any; data_: any, error: any, data_type: any | undefined, pagination: any, extra: any }) {
  const supabase = createClient()
  const csvConfig = mkConfig({
    fieldSeparator: ',',
    decimalSeparator: '.',
    useKeysAsHeaders: true,
  });
  const { show: show_toast, ref: toastRef } = useContext(ToastContext)
  const handleExportDataCSV = (rows: MRT_Row<T>[]) => {
    const csv = generateCsv(csvConfig)(rows.map((row) => {
      return { ...row._valuesCache, created_at: new Date(row._valuesCache.created_at).toLocaleString('fr'), delivery_request_date: new Date(row._valuesCache.delivery_request_date).toLocaleString('fr') }
    }));
    download(csvConfig)(csv);
    toastRef?.show({ severity: 'success', summary: 'Prothesus', detail: 'CSV exported', life: 3000 })
  };
  const handleExportRows = (rows: MRT_Row<T>[]) => {
    const doc = new jsPDF({ orientation: 'landscape', format: '' });
    // const tableData = rows.map((row) => Object.entries(row._valuesCache).sort(([keya,vala],[keyb,valab])=> columns.map((col)=> col.accessorKey).indexOf(keyb)-columns.map((col)=> col.accessorKey).indexOf(keya)).map(([key, val], idx) => key.includes('date') || key.includes('created') ? new Date(val).toLocaleString('fr') : val))
    const tableData = rows.map((row) => Object.entries(row._valuesCache).map(([key, val], idx) => key.includes('date') || key.includes('created') ? new Date(val).toLocaleString('fr') : val))
    const tableHeaders = columns.map((col) => col.header)
    console.log("handleExportRows", tableData)
    console.log("handleExportRows", tableHeaders)
    autoTable(doc, {
      head: [tableHeaders],
      body: tableData as RowInput[],
      didParseCell: (data) => {
        // if (data.row.index === 1) {
        //   data.cell.styles.fillColor = [40, 170, 100];
        // }
        if (data?.row.cells[3].text[0] === "A régler") {
          data.row.cells[3].styles.fillColor = [255, 255, 0];
        }
        else if (data?.row.cells[3].text[0] === "Réglé") {
          data.row.cells[3].styles.fillColor = [255,111 , 255];
        }
      },
      headStyles: {
        halign: 'center',
      },
      // alternateRowStyles: {
      //   fillColor: [74, 96, 117],
      // },
      columnStyles: {
        0: { halign: 'center', fillColor: [33, 150, 243] },
        9: { halign: 'center', fillColor: [252, 146, 158] },
        4: { halign: 'center', fillColor: [0, 200, 0] }

      },
    });

    doc.save('cas.pdf');
    toastRef?.show({ severity: 'success', summary: 'Prothesus', detail: 'Exported PDF', life: 3000 })
    console.log(rows)
  };
  const toast = useRef<any>(null);
  const menuRight = useRef<any>(null);
  const { push } = useRouter();
  const { mutate } = useSWRConfig()

  const [visible, setVisible] = useState(false);
  const [case_id, setCaseId] = useState(0);
  const [case_, setCase] = useState<T | T[]>();
  const [supaSession, setSupaSession] = useState<AuthSession | null>(null);

  const [detailsDialogVisible, setDetailsDialogVisible] = useState(false);
  const [invoiceDialogVisible, setInvoiceDialogVisible] = useState(false);
  const [editVisible, setEditVisible] = useState(false);
  const [createVisible, setCreateVisible] = useState(false);
  const getSeverity = (status: string) => {
    switch (status) {
      case 'En cours':
        return 'success';
      case 'Nouveau':
        return 'warning';
      case 'Essai 1':
        return 'zviti';
      case 'Essai Biscuit':
        return 'horr';
      case 'Terminé':
        return 'danger';
      case 'Livraison PMMA':
        return 'pmma';
      case 'Livraison':
        return 'info';
      default:
        return null;
    }
  }
  function onPaginationChange(state: any) {
    data_.pagination.set(state)
    console.log(data_.pagination);

  };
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
  const [numPages, setNumPages] = useState<number | null>(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [editDisplayMode, setEditDisplayMode] = useState<"modal" | "cell" | "row" | "table" | "custom" | undefined>('modal');


  const accept = () => {
    toastRef?.show({ severity: 'info', summary: 'Prothesus', detail: 'You have accepted', life: 3000 });
  };

  const reject = () => {
    toastRef?.show({ severity: 'warn', summary: 'Rejected', detail: 'You have rejected', life: 3000 });
  };
  const formatCurrency = (value: number) => {
    return value?.toLocaleString('fr-DZ', {
      style: 'currency',
      currency: 'DZD'
    });
  };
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
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const columns = useMemo<MRT_ColumnDef<T>[]>(
    () =>
      Object.entries(data_.data_type.properties).filter(([key, value], index) => !['modified_by', 'created_by', 'odonto'].includes(key)).map(([key, value], index) => {
        if (key === "status") {
          // console.log(data_.data_type.properties[key].allOf[0]['$ref'].enum)
          return {
            header: data_.data_type.properties[key].title ?? key,
            filterVariant: 'multi-select',
            filterSelectOptions: ['Nouveau', 'En cours', "Livraison PMMA", 'Livraison', 'Terminé'],
            accessorKey: key,
            size: 110,
            muiTableBodyCellProps: {
              align: 'center',
            },

            id: key,
            enableEditing: true,
            Cell: ({ cell, row }) =>
              <Tag

                key={row.original.code + row.original.created}
                severity={getSeverity(cell.getValue<string>())}
                value={cell.getValue<string>()}
                style={{ width: '9rem', height: '3rem', fontSize: 11 }}
              />,
            Edit: ({ cell }) => <Dropdown />
          }
        }
        if (key === "patient_id") {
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
            Cell: ({ cell, row }) => `${row.original.first_name_patient} ${row.original.last_name_patient}`

          }

        }
        if (key === "praticien") {
          return {
            header: data_.data_type.properties[key].title ?? key,
            accessorKey: key,
            size: 145,
            muiTableHeadCellProps: {
              align: 'left',
            },
            muiTableBodyCellProps: {
              align: 'left',
            },
            // editSelectOptions: data_.data_type.properties[key]['$ref'].enum , 
            muiEditTextFieldProps: {
              // select: true,
              variant: 'outlined',
              SelectProps: {
                multiple: false,
                // value: formState.userRoles,
                // onChange: handleFieldChange
              }
              // error: !!validationErrors?.state,
              // helperText: validationErrors?.state,
            },
            muiTableFooterCellProps: {
              align: 'center',
            },
            id: key,
            Cell: ({ cell, row }) => row.original.praticien
          }
        }
        if (data_.data_type.properties[key].format === 'date-time' || data_.data_type.properties[key].format === 'date') {
          if (key !== "created_at")
            return {
              accessorFn: (row) => new Date(row[key]),
              header: data_.data_type.properties[key].title ?? key,
              filterVariant: 'date-range',

              sortingFn: 'datetime',
              // accessorKey: key,
              muiTableBodyCellProps: {
                align: 'center'
              },
              Cell: ({ cell }) => {
                const due_days = dayjs(cell.getValue<Date>()).diff(dayjs(new Date()), 'day')
                return <Stack direction={'row'} alignContent={'center'} alignItems={'center'} spacing={1}>
                  <span>
                    {cell.getValue<Date>()?.toLocaleDateString('fr')}
                  </span>
                  <Tooltip target=".custom-target-icon" />
                  <i className="custom-target-icon pi pi-exclamation-circle p-text-secondary p-overlay-badge"
                    data-pr-tooltip={`${Math.abs(due_days)} ${due_days > 0 ? 'jour(s) restant(s)' : due_days === 0 ? 'jour de livraison' : 'jour(s) retard'}`}
                    data-pr-position="right"
                    data-pr-at="right+5 top"
                    data-pr-my="left center-2"
                    style={{ fontSize: '1rem', cursor: 'pointer' }}>
                    <Badge size={'normal'} severity={due_days > 0 ? 'success' : due_days === 0 ? 'warning' : 'danger'} className={`${due_days === 0 ? 'fadeout animation-duration-1000 animation-iteration-infinite' : ''}`}></Badge>
                  </i>
                </Stack>
              },
              id: key,
            }
          else return {
            accessorFn: (row) => new Date(row[key]),
            header: data_.data_type.properties[key].title ?? key,
            filterVariant: 'date-range',
            sortingFn: 'datetime',
            // accessorKey: key,
            muiTableBodyCellProps: {
              align: 'center'
            },
            Cell: ({ cell }) => {
              return cell.getValue<Date>()?.toLocaleDateString('fr')

            },
            id: key,
          }
        }
        if (key === "clinic_id") {
          return {
            id: key,
            header: data_.data_type.properties[key].title ?? key,
            accessorFn: (row) => row.clinic?.name || '',
            // accessorKey: key,
            size: 145,
            enableGlobalFilter: true,
            filterFn: (row, id, filterValue) =>
              row.original.clinic.name.toLowerCase().includes(filterValue),
            muiTableBodyCellProps: {
              align: 'center',
            },
            Cell: ({ cell, row, renderedCellValue }) => row.original.clinic?.name
          }
        }
        if (key === "laboratory_id") {
          return {
            size: 145,
            header: data_.data_type.properties[key].title ?? key,
            filterFn: (row, id, filterValue) =>
              row.original.laboratory.name.toLowerCase().includes(filterValue),
            // accessorKey: key,
            accessorFn: (row) => row.laboratory?.name || '',

            id: key,
            Cell: ({ cell, row }) => row.original.laboratory?.name
          }
        }
        if (key === "payment_status") {
          return {
            header: data_.data_type.properties[key].title ?? key,
            accessorKey: key,
            filterVariant: 'multi-select',
            filterFn: 'includesStringSensitive',
            filterSelectOptions: ['Réglé', 'A régler'],
            muiTableBodyCellProps: {
              align: 'center',
            },
            id: key,
            size: 124,
            Cell: ({ cell, row }) => <>{row.original.payment_status === "Réglé" && <FontAwesomeIcon icon={faCheckSquare} size='2xl' color='green' />}
              {row.original.payment_status === "A régler" && <FontAwesomeIcon icon={faXmarkCircle} size='2xl' style={{ color: "Tomato" }}></FontAwesomeIcon>}</>
          }
        }
        if (key === "payment_price") {
          return {
            header: data_.data_type.properties[key].title ?? key,
            accessorKey: key,
            muiTableBodyCellProps: {
              align: 'right',
            },
            size: 110,
            id: key,
            Cell: ({ cell, row }) => <b>{formatCurrency(row.original.payment_price)}</b>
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
        if (key === "id") return {
          muiTableBodyCellProps: {
            align: 'center',
          },
          header: 'N° Cas',//data_.data_type.properties[key].title ?? key,
          accessorKey: key,
          size: 120,
          id: key,
          Cell: ({ row }) => <Tag style={{ width: '4rem', height: '3rem', fontSize: 11, fontWeight: 'bold', background: 'linear-gradient(0deg, var(--primary-700)  60%, var(--primary-color) 80%)' }} value={row.original.id} />,
          Edit: () => null,
        }
        else {
          return {
            header: data_.data_type.properties[key].title ?? key,
            accessorKey: key,
            id: key,
            // Edit: () => null,
          };

        }
      })
    ,
    [],
  );
  console.log("############## data from api ", data_);
  const table = useMaterialReactTable<T>({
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
    enableSorting: true,
    enableMultiSort: true,
    isMultiSortEvent: () => true,
    enableExpandAll: true,
    enableEditing: true,
    enableExpanding: true,
    // manualPagination: true,
    // enableRowVirtualization: true,
    // enablePagination: true,
    enableBottomToolbar: true,
    globalFilterFn: 'contains',
    muiSearchTextFieldProps: {
      sx: {
        '& .css-12yjm75-MuiInputBase-input-MuiOutlinedInput-input:not(:placeholder-shown)': {
          backgroundColor: 'red'
        }
      }
    },
    initialState: { globalFilter: data_.extra, showGlobalFilter: true, columnPinning: { left: ['mrt-row-actions'] } },
    // {
    //   // pagination: { pageSize: 5, pageIndex: 1 },
    //   columnVisibility: { created_by: false, created: false, modfied_by: false, modified: false, modified_by: false, id: true },
    //   density: 'compact',
    //   showGlobalFilter: true,
    //   sorting: [{ id: 'id', desc: true }],
    //   columnPinning: {
    //     right: ['mrt-row-actions']
    //   }
    // },
    state: {

      // showAlertBanner:true,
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
        // size: (ability.can('read', 'cases') ? 40 : 3) + (ability.can('update', 'cases') ? 40 : 3)
        //   + (ability.can('print', 'cases') ? 40 : 3) + (ability.can('delete', 'cases') ? 40 : 3)
        // ,
        size: 180,
        enableHiding: true,
        grow: true,
        enablePinning: true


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
      // grow: true,
      enableMultiSort: true,
    },
    muiTableBodyCellProps: ({ cell, table, row }) => ({
      onClick: (event) => {
        if (!cell.id.includes("mrt-row-")) {
          setEditDisplayMode('cell');
          table.setEditingCell(cell);
          console.info(event, cell.id);
        }
      },
    }),
    muiEditRowDialogProps: ({ row, table }) => ({
      //optionally customize the dialog
      // about:"edit modal",
      open: editVisible || createVisible,
      sx: {
        '& .MuiDialog-root': {
          display: 'none'
        },
        '& .MuiDialog-container': {
          display: 'none'
        },
        zIndex: table.getState().isFullScreen ? 1301 : 1100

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
        // "& div:nth-child(-n+3)" : {
        //    backgroundColor: "var(--surface-card) !important",
        //   // boxShadow :" 0 1px 2px -1px rgba(97, 97, 97, 0.5) inset;"
        // },
        "& .MuiTablePagination-root ": {
          // backgroundColor: "var(--surface-card) !important",
          fontFamily: "var(--font-family)",
          fontFeatureSettings: "var(--font-feature-settings, normal)",
          color: "var(--surface-900) !important",
          backgroundColor: "var(--surface-card)",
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
        "& .MuiAlert-colorInfo": {
          backgroundColor: "hsl(from var(--primary-color) h s l / 0.3) !important",
          color: "var(--surface-900) !important",
          "& .MuiChip-colorDefault ": {
            backgroundColor: "var(--primary-color) !important",
            color: "var(--surface-900) !important",
          }
        },

        // "& .MuiBox-root " :{
        //   backgroundColor: "var(--surface-card) !important",
        //   fontFamily: "var(--font-family)",
        // fontFeatureSettings: "var(--font-feature-settings, normal)",
        // color: "var(--surface-900) !important",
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
        // '& .MuiTablePagination-root':{
        //   backgroundColor: "var(--surface-card) !important",
        // },
        backgroundColor: "var(--surface-card) !important",
        color: "var(--surface-900) !important",
        fontFamily: "var(--font-family)",
        fontFeatureSettings: "var(--font-feature-settings, normal)",
      },
    },
    muiTableContainerProps: ({ table }) => ({
      className: "p-datatable-gridlines text-900 font-medium text-xl",
      sx: {
        '& tr > th[data-pinned*="true"]::before': {
          backgroundColor: 'var(--surface-ground) !important',
        },
        fontFamily: "var(--font-family)",
        fontFeatureSettings: "var(--font-feature-settings, normal)",
        // borderRadius: '0',
        // border: '1px dashed #e0e0e0',
        backgroundColor: "var(--surface-card)",
        height: table.getState().isFullScreen ? `calc(100vh)` : table.getState().grouping.length > 0 ? `calc(100vh - 9rem - ${60}px - ${table.refs.topToolbarRef.current?.offsetHeight}px)` : `calc(100vh - 9rem - ${table.refs.topToolbarRef.current?.offsetHeight}px - ${table.refs.bottomToolbarRef.current?.offsetHeight}px )` //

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
        backgroundColor: "var(--surface-card) !important",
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
          backgroundColor: 'var(--surface-card) !important',
          color: "var(--surface-900) !important",
          fontFamily: "var(--font-family)",
          fontFeatureSettings: "var(--font-feature-settings, normal)",
        },
        '& tr:nth-of-type(even) > td': {
          backgroundColor: 'var(--surface-ground) !important',
          color: "var(--surface900) !important",
          fontFamily: "var(--font-family)",
          fontFeatureSettings: "var(--font-feature-settings, normal)",
        },
        '& tr > td[data-pinned*="true"]::before': {
          backgroundColor: 'var(--surface-ground) !important',
        },
      },
    },
    muiDetailPanelProps: () => ({
      sx: (theme) => ({
        backgroundColor:
          theme.palette.mode === 'dark'
            ? 'rgba(255,210,244,0.1)'
            : 'rgba(0,0,0,0.1)',
      }),
    }),
    editDisplayMode: editDisplayMode,
    createDisplayMode: 'modal',
    onEditingCellChange: () => setEditDisplayMode('modal'),
    onEditingRowSave: async ({ table, values, row, exitEditingMode }) => {
      console.log('************************onEditingRowSave', values)
      const { id, created_at, odonto, ...updates } = values;

      updates.delivery_request_date = (updates.delivery_request_date as Date).toDateString()
      console.log('************************onEditingRowSave', updates)

      const { data, error } = await supabase
        .from('cases')
        .update(updates)
        .eq('id', row.original.id).select();

      if (data) {
        console.log('************************onEditingRowSave--odonto_acts', data)
        toastRef?.show({ severity: 'info', summary: 'Edition', detail: 'Enregistré', life: 3000 });
        mutate('/test00/cases')
        if (odonto && odonto.length > 0) {
          const odonto_ = odonto.map(element => {
            if (element.created_by === null) {
              const { created_by, ...rest } = element
              return { ...rest, case_id: id, created_by: supaSession?.user.id };
            }
            else { return { ...element, case_id: id } }
          })

          console.log("_____________________________", odonto_)
          const { data: delete_data, error: delete_error } = await supabase
            .from('cases_acts')
            .delete().match({ case_id: id })
          const { data, error } = await supabase
            .from('cases_acts')
            .insert(odonto_, { defaultToNull: false })
            ;
          mutate('/test00/cases')

          console.log(data, error)
        }
      }
      if (error) {
        toastRef?.show({ severity: 'warn', summary: 'Edition', detail: 'Erreur :', life: 3000 });
      }
      table.setEditingRow(null); //exit editing mode
    },
    onEditingRowCancel: () => {
      //clear any validation errors
      table.setEditingRow(null); //exit editing mode

      toastRef?.show({ severity: 'info', summary: 'Edition', detail: 'Annulation' });
    },
    onCreatingRowSave: async ({ table, values }) => {
      console.log("onCreatingRowSave", values);
      const { created_at, odonto, ...updates } = values;
      const { data: created_case, error } = await supabase
        .from('cases')
        .insert(updates).select();
      if (created_case) {
        console.log('************************onCreatingRowSave--odonto_acts', created_case)
        toastRef?.show({ severity: 'info', summary: 'Edition', detail: 'Enregistré', life: 3000 });
        mutate('/test00/cases')
        if (odonto && odonto.length > 0) {
          const odonto_ = odonto.map(element => {
            element.case_id = created_case[0].id;
            const { created_by, ...rest } = element;
            if (created_by)
              return { ...rest, created_by: created_by };
            else return { ...rest, created_by: supaSession?.user.id };
          });
          console.log("_____________________________", odonto)
          const { data, error } = await supabase.from('cases_acts').insert(odonto_);
          mutate('/test00/cases')
          console.log(data, error)
        }
      }
      if (error) {
        toastRef?.show({ severity: 'warn', summary: 'Edition', detail: 'Erreur :', life: 3000 });
      }
      table.setCreatingRow(null); //exit editing mode
    },
    onCreatingRowCancel: () => {
      //clear any validation errors
      toastRef?.show({ severity: 'info', summary: 'Ajout', detail: 'Annulation' });
      setCreateVisible(false)
    },
    renderTopToolbarCustomActions: ({ table }) => (
      <Stack direction={"row"} spacing={1}>
        <Can I="create" a={"cases"}>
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
            severity='help'
          >
          </Button></Can>
        {/* <Can I="print" a={"cases"}>
          <Button
            icon="pi pi-print"
            rounded
            // id="basic-button"
            aria-controls={open ? 'basic-menu' : undefined}
            aria-haspopup="true"
            aria-expanded={open ? 'true' : undefined}
            onClick={(event) => {
              // table.setCreatingRow(true); setCreateVisible(true), console.log("creating row ...");
              console.log(typeof data_.data_)
              setCase(table.getRowModel().rows.map((row) => row.original))
              setInvoiceDialogVisible(true)

            }}
            size="small"
            severity='help'
          >
          </Button>
        </Can> */}
        <Can I="delete" a={"cases"}>
          <Button
            rounded
            // disabled={!(table.getSelectedRowModel().rows.length > 0)}
            // id="basic-button"
            aria-controls={open ? 'basic-menu' : undefined}
            aria-haspopup="true"
            aria-expanded={open ? 'true' : undefined}
            onClick={handleClick}
            icon="pi pi-trash"
            // style={{  borderRadius: '0', boxShadow: 'none', backgroundColor: 'transparent' }}
            size="small"
            severity='warning'
          >
          </Button>
        </Can>
        <Can I="export" a={"cases"}>
          <Button icon="pi pi-file-pdf" rounded severity='danger' color={"red"} size="small"
            aria-label="edit" onClick={() => {
              toastRef?.show({ severity: 'info', summary: 'Prothesus', detail: 'Exporting PDF ...', life: 3000 })
              console.log(table.getSortedRowModel().rows)
              handleExportRows(table.getRowModel().rows)
              // console.log(table.getState())
              // window.localStorage.setItem('table', JSON.stringify(table.getState()))
            }
            }>

          </Button>
          <Button icon="pi pi-file-excel" severity='success' rounded color={rowActionEnabled ? "secondary" : "primary"} size="small"
            aria-label="edit" onClick={() => {
              toastRef?.show({ severity: 'info', summary: 'Prothesus', detail: 'Exporting EXCEL/CSV ...', life: 3000 })
              handleExportDataCSV(table.getRowModel().rows)
              // console.log(JSON.parse(window.localStorage.getItem('table')!));
              // table.setState(JSON.parse(window.localStorage.getItem('table')!));
            }}>
          </Button>
        </Can>
        <Button icon="pi pi-refresh" rounded color={rowActionEnabled ? "secondary" : "primary"} size="small"
          aria-label="edit" onClick={() => {
            // setRowActionEnabled(!rowActionEnabled)
            console.log(table.getState())
            mutate('/test00/cases')
            toastRef?.show({ severity: 'info', summary: 'Prothesus', detail: 'Refreshing data ...', life: 3000 })
          }
          }
        />
      </Stack>
    ),
    renderCreateRowDialogContent: CaseEditForm,
    renderEditRowDialogContent: CaseEditFormSplitted,
    renderDetailPanel: ({ row }) => (
      row.original.odonto && <Card className='w-full'>
        <DataTable paginator rows={5} rowsPerPageOptions={[2, 5, 10, 25, 50, 70, 90, 120]} rowHover resizableColumns showHeaders stripedRows showGridlines scrollable value={row.original.odonto} responsiveLayout="scroll" className='w-full'>
          {/* <Column align={'center'} field="case_id" header="Cas" sortable></Column> */}
          <Column field="act" header={`Soin (${row.original.odonto.length})`} sortable></Column>
          <Column align={'center'} field="tooth_id" header="N° Dent" body={""} sortable></Column>
          <Column field="created_at" header="Date" body={(data, options) => new Date(data.created_at).toLocaleString('fr')} sortable></Column>
          <Column field="price" header="Tarif" body={""} sortable></Column>
          <Column align={'center'} field="details.teinte" header="Teinte" body={(data) => data.details ? <Tag severity={'info'} style={{ width: "6rem" }} value={data.details.teinte}></Tag> : ''} sortable></Column>
          <Column align={'center'} field="details.materiaux" header="Matériaux" body={(data) => data.details ? <Tag severity={'warning'} value={data.details.materiaux}></Tag> : ''} sortable></Column>
        </DataTable>
      </Card>
    ),
    renderRowActions: ({ cell, row, table }) => (

      <ButtonGroup >
        {editDisplayMode === "cell" && <Button size='small' icon="pi pi-save" onClick={() => { setEditDisplayMode('modal'); console.log("exiting cell editing ..."); table.setEditingCell(null); }} rounded outlined />}
        <Can I="read" a={"cases"}>
          <Button size='small' icon="pi pi-eye" onClick={() => { setCaseId(row.original.id); setCase(row.original); setDetailsDialogVisible(true) }} rounded outlined />
        </Can>
        <Can I="update" a={"cases"}>
          <Button size='small' icon="pi pi-pencil" onClick={async () => {
            if (row.original.status === 'Nouveau' && supaSession?.user.app_metadata.role.includes('prothesiste')) {
              await supabase.from('cases').update({ status: 'En cours' }).eq('id', row.original.id);
              await mutate('/test00/cases');

            }
            table.setEditingRow(row);
            setEditVisible(true);
            console.log("editing row ...");
          }
          }
            rounded outlined
          />
        </Can>
        <Can I="print" a={"cases"}>
          <Button size='small' icon="pi pi-print" onClick={async () => {
            console.log("printing row ...");
            setCase(row.original);
            setInvoiceDialogVisible(true);

          }}
            rounded outlined
          />
        </Can>
        <Can I="delete" a={"cases"}>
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
        </Can>
        <ConfirmPopup />
      </ButtonGroup>

    ),
    // mrtTheme: (theme) => ({
    //   // baseBackgroundColor: 'hsla(0, 0, 0,0)',

    //   draggingBorderColor: theme.palette.secondary.main,
    // }),

  });
  useEffect(() => { }, []);
  // console.log(data_.isLoading)
  //note: you can also pass table options as props directly to <MaterialReactTable /> instead of using useMaterialReactTable
  //but the useMaterialReactTable hook will be the most recommended way to define table options
  return (<>
    <MaterialReactTable table={table} />
    <Toast ref={toast} />
    <Dialog maximizable
      dismissableMask
      visible={(detailsDialogVisible || invoiceDialogVisible)}
      style={{ width: '70vw', zIndex: 1301 }}
      onHide={() => { if (!detailsDialogVisible && !invoiceDialogVisible) return; setDetailsDialogVisible(false); setInvoiceDialogVisible(false); }}
      header={invoiceDialogVisible ? `Facture CAS n° ${case_?.id}` : `Résumé CAS n° ${case_?.id}`}
      headerClassName='font-semibold text-2xl text-primary'
    >
      {detailsDialogVisible && <CaseDetails params={{ case_id: null, extra: case_ }} />}
      {invoiceDialogVisible &&
        <InvoicePageEdit
          data={{
            ...initialInvoice,
            companyName: supaSession?.user.app_metadata.role === 'super-prothesiste' ? supaSession?.user.app_metadata.laboratory_name : supaSession?.user.app_metadata.clinic_name,
            clientName: case_?.clinic.name,
            productLines: case_?.odonto,
            invoiceDate: new Date().toLocaleDateString('fr'),
            invoiceTitle: `${new Date(case_?.created_at).getFullYear()}/CAS/${case_?.id}`,
            name: `${case_?.praticien}`
          }} pdfMode={false}
        />}
    </Dialog>
  </>
  )
}

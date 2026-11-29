import { ProductLine, Invoice, CaseLine, CasesInvoice } from './types';

export const initialProductLine: ProductLine = {
    act: '',
    details: { teinte: 'A1', materiaux: 'M1' },
    tooth_id: 0,
    price: 0
};
export const initialCaseLine: CaseLine = {
    id: 0,
    clinic: { name: "", id: 0 },
    praticien: "",
    created_at: "",
    price:0 ,

};

export const initialInvoice: Invoice = {
    logo: '/layout/images/tooth.png',
    logoWidth: 60,
    qrWidth:75,
    qr:'',
    title: 'Facture',
    companyName: '',
    name: '',
    companyAddress: '',
    companyAddress2: '',
    companyCountry: 'Algérie',
    billTo: 'Facture pour:',
    clientName: '',
    clientAddress: '',
    clientAddress2: '',
    clientCountry: 'Algérie',
    invoiceTitleLabel: 'Facure n°',
    invoiceTitle: '2024/P/YAGOUB',
    invoiceDateLabel: 'Date Facture',
    invoiceDate: new Date().toLocaleDateString('fr'),
    invoiceDueDateLabel:'Date Echéance', //new Date(new Date().setDate(new Date().getDate()+10)).toLocaleString('fr'),
    invoiceDueDate: '',//new Date().toLocaleString('fr'),
    productLineDescription: 'Soin',
    productLineQuantity: 'N° Dent',
    productLineQuantityRate: 'Tarif',
    productLineQuantityAmount: 'Total',
    productLines: [
        {
            act: 'Couronne',
            details: { teinte: 'A1', materiaux: 'Céramique' },
            tooth_id: 12,
            price: 55000
        },
        {
            ...initialProductLine
        },
        {
            ...initialProductLine
        }
    ],
    subTotalLabel: 'Sous Total',
    taxLabel: 'T.V.A (0%)',
    totalLabel: 'TOTAL',
    currency: 'DA',
    notesLabel: 'Notes',
    notes: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
    termLabel: 'Conditions',
    term: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.'
};
export const initialCaseInvoice: CasesInvoice = {
    logo: '/layout/images/tooth.png',
    logoWidth: 60,
    title: 'Facture',
    companyName: '',
    name: '',
    companyAddress: '',
    companyAddress2: '',
    companyCountry: 'Algérie',
    billTo: 'Facture pour:',
    clientName: '',
    clientAddress: '',
    clientAddress2: '',
    clientCountry: 'Algérie',
    invoiceTitleLabel: 'Facure n°',
    invoiceTitle: '2024/P/YAGOUB',
    invoiceDateLabel: 'Date Facture',
    invoiceDate: new Date().toLocaleDateString('fr'),
    invoiceDueDateLabel:'Date Echéance', //new Date(new Date().setDate(new Date().getDate()+10)).toLocaleString('fr'),
    invoiceDueDate: '',//new Date().toLocaleString('fr'),
    productLineDescription: 'N° CAS',
    productLineQuantity: 'PRATICIEN',
    productLineQuantityRate: 'Tarif',
    productLineQuantityAmount: 'Total',
    productLines: [
        {
            id: 213,
            clinic: { name: "Clinique Beta", id: 1 },
            praticien: "John Doe",
            created_at: "12/12/2024",
            price: 55000
        },
        {
            ...initialCaseLine
        },
        {
            ...initialCaseLine
        }
    ],
    subTotalLabel: 'Sous Total',
    taxLabel: 'T.V.A (0%)',
    totalLabel: 'TOTAL',
    currency: 'DA',
    notesLabel: 'Notes',
    notes: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
    termLabel: 'Conditions',
    term: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.'
};
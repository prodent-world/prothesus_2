import { CSSClasses } from '../data/types'

const colorDark = '#222'
const colorDark2 = '#666'
const colorGray = '#e3e3e3'
const colorWhite = '#fff'

const styles: CSSClasses = {
  dark: {
    color: colorDark,
  },

  white: {
    color: colorWhite,
  },

  'bg-dark': {
    backgroundColor: colorDark2,
  },

  'bg-gray': {
    backgroundColor: colorGray,
  },

  flex: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'nowrap',
  },

  'w-pdf-auto': {
    flex: 1,
    paddingRight: '8px',
  },

  'ml-30': {
    flex: 1,
  },

  'w-pdf-100': {
    width: '100%',
  },

  'w-pdf-50': {
    width: '50%',
  },

  'w-pdf-55': {
    width: '55%',
  },

  'w-pdf-45': {
    width: '45%',
  },

  'w-pdf-60': {
    width: '60%',
  },

  'w-pdf-40': {
    width: '40%',
  },

  'w-pdf-48': {
    width: '48%',
  },
  'w-pdf-33': {
    width: '33%',
  },
  'w-pdf-17': {
    width: '17%',
  },

  'w-pdf-18': {
    width: '18%',
  },
  'w-pdf-20': {
    width: '20%',
  },
  'w-pdf-13': {
    width: '13%',
  },
  'w-pdf-22': {
    width: '22%',
  },

  'w-pdf-10': {
    width: '10%',
  },
  'fs-30' :{
    fontSize:30,
  },

  row: {
    borderBottom: `1px solid ${colorGray}`,
  },
  'row-top': {
    borderTop: `1px solid ${colorGray}`,
  },

  'mt-40': {
    marginTop: '40px',
  },

  'mt-30': {
    marginTop: '30px',
  },

  'mt-20': {
    marginTop: '20px',
  },

  'mt-10': {
    marginTop: '10px',
  },

  'mb-5': {
    marginBottom: '5px',
  },

  'p-4-8': {
    padding: '4px 8px',
  },

  'p-5': {
    padding: '5px',
  },

  'pb-10': {
    paddingBottom: '10px',
  },

  right: {
    textAlign: 'right',
  },

  bold: {
    fontWeight: 'bold',
  },

  'fs-20': {
    fontSize: '20px',
  },

  'fs-45': {
    fontSize: '45px',
  },

  page: {
    fontFamily: 'Noto',
    fontSize: '13px',
    color: '#555',
    padding: '40px 35px',
  },

  span: {
    padding: '4px 12px 4px 0',
  },

  logo: {
    display: 'block',
  },
}

export default styles

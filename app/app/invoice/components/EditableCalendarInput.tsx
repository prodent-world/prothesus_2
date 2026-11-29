'use client';
import { FC } from 'react'
import { Text } from '@react-pdf/renderer'
// import 'react-datepicker/dist/react-datepicker.css'
import compose from '../styles/compose'
import { Calendar } from 'primereact/calendar'

interface Props {
  className?: string
  value?: Date
  selected?: Date
  onChange?: (date: Date | null) => void
  pdfMode?: boolean
}

const EditableCalendarInput: FC<Props> = ({ className, value, selected, onChange, pdfMode }) => {
  return (
    <>
      {pdfMode ? (
        <Text style={compose('span ' + (className ? className : ''))}>{value?.toLocaleDateString('fr')}</Text>
      ) : (
        <Calendar
          value={value}
          style={{maxHeight:'27px'}}
          className={'w-full border-none'}
          // selected={selected}
          onChange={onChange ? (date) => onChange(date.value!) : () => null}
          // dateFormat="MMM dd, yyyy"
        />
      )}
    </>
  )
}

export default EditableCalendarInput

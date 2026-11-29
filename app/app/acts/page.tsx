'use client';

import { MRT_PaginationState } from 'material-react-table';
import { useState } from 'react';
import { $Patients, Patients } from '@/types/schema';
import useSWR from 'swr';
import { createClient } from '@/utils/supabase/client';
import GenericTable from './(components)/GenericTAble';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers';
interface ToothAct {
  act: string;
  act_id: number;
  ngraph: number;
  tooth_id: number;
}
const  $ToothAct = {
  properties: {
  act: { type: 'string',
    title: 'Acte'},
  
  act_id: { type: 'number',
    title: 'Acte ID'},
  ngraph: { type: 'number',
    title: 'NGRAPH'},

  tooth_id:{ type: 'number',
    title: 'N° Dent'},

  }
}
const ActsTable = () => {

  const supabase = createClient();


  const { data, error, isLoading,mutate} = useSWR('/test0/acts', async () => {
    const { data, error } = await supabase.from("acts_duplicate").select(`*`)
    // eslint-disable-next-line no-console
    console.log("acts", data);
    if (!error)
      return data
    else return []

  });
  const [pagination, setPagination] = useState<MRT_PaginationState>({
    pageIndex: 0,
    pageSize: 5, //customize the default page size
  });

  return (
    <div className="grid">

      <div className="col-12">
      <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="fr">
        <GenericTable<ToothAct> data_={data} isLoading={isLoading} error={error} data_type={$ToothAct} pagination={{ "set": setPagination, "pagi": pagination }} mutate={mutate}></GenericTable>
      </LocalizationProvider>
      </div>
    </div>
  );
};

export default ActsTable;

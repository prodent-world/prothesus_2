'use client';

import { MRT_PaginationState } from 'material-react-table';
import { useState } from 'react';
import { $ActsPrices, $Patients, Patients } from '@/types/schema';
import useSWR from 'swr';
import { createClient } from '@/utils/supabase/client';
import GenericTable from './../(components)/GenericTAble';
import GenericTablePrices from '../(components)/GenericTAblePrices';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
interface ToothAct {
  act: string;
  act_id: number;
  ngraph: number;
  tooth_id: number;
}
const $ToothAct = {
  properties: {
    act: {
      type: 'string',
      title: 'Acte'
    },

    act_id: {
      type: 'number',
      title: 'Acte ID'
    },
    ngraph: {
      type: 'number',
      title: 'NGRAPH'
    },

    tooth_id: {
      type: 'number',
      title: 'N° Dent'
    },

  }
}
const ActsTable = () => {

  const supabase = createClient();
  const { data: acts_prices_data, error: acts_prices_error, isLoading: acts_prices_isLoading, mutate: acts_prices_mutate } = useSWR('/test0/cases_acts_prices', async () => {
    const { data, error } = await supabase.from("cases_acts_prices").select(`*,act:act_id(act_id,tooth_id,act),laboratory:laboratory_id(*)`)
    // eslint-disable-next-line no-console
    console.log("cases_acts_prices", data);
    if (!error)
      return data
    else return []

  });
  const { data, error, isLoading, mutate } = useSWR('/test0/acts', async () => {
    const { data, error } = await supabase.from("acts_duplicate").select(
      `
      *
        `
    )
    // eslint-disable-next-line no-console
    console.log("acts", data);
    if (!error)
      return data
    else return []

  });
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
  const [pagination, setPagination] = useState<MRT_PaginationState>({
    pageIndex: 0,
    pageSize: 5, //customize the default page size
  });
  return (
    <div className="grid w-full">
      <div className="col-12 w-full">
        <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="fr">
          <GenericTablePrices<ToothAct> data_={acts_prices_data} isLoading={acts_prices_isLoading} error={acts_prices_error} data_type={$ActsPrices} pagination={{ "set": setPagination, "pagi": pagination }} extra={{ acts_data: data, configs_data: configs_data }} mutate={acts_prices_mutate}></GenericTablePrices>
        </LocalizationProvider>
      </div>
    </div>
  );
};

export default ActsTable;

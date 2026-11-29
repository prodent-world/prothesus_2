'use client';

import { MRT_PaginationState } from 'material-react-table';
import { useState } from 'react';
import { $Laboratories, Laboratories, } from '@/types/schema';
import useSWR from 'swr';
import { createClient } from '@/utils/supabase/client';
import GenericTable from './(components)/GenericTAble';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';

const LaboratoriesTable = () => {

  const supabase = createClient();


  const { data, error, isLoading, mutate } = useSWR('/test0/labs', async () => {
    const { data, error } = await supabase.from("laboratories").select(
      `
      *,prices:cases_acts_prices(*,act:act_id(*))

        `
    )
    // eslint-disable-next-line no-console
    console.log("laboratories", data);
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
          <GenericTable<Laboratories> data_={data} isLoading={isLoading} error={error} data_type={$Laboratories} pagination={{ "set": setPagination, "pagi": pagination }} mutate={mutate}></GenericTable>
        </LocalizationProvider>
      </div>
    </div>
  );
};

export default LaboratoriesTable;

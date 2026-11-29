'use client';

import { MRT_PaginationState } from 'material-react-table';
import { useState } from 'react';
import { $Clinics, Clinics } from '@/types/schema';
import useSWR from 'swr';
import { createClient } from '@/utils/supabase/client';
import GenericTable from './(components)/GenericTAble';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';

const ClinicsTable = () => {

  const supabase = createClient();


  const { data, error, isLoading, mutate } = useSWR('/test0/clinics', async () => {
    const { data, error } = await supabase.from("clinics").select(
      `
      *

        `
    )
    // eslint-disable-next-line no-console
    console.log("clinics", data);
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
          <GenericTable<Clinics> data_={data} isLoading={isLoading} error={error} data_type={$Clinics} pagination={{ "set": setPagination, "pagi": pagination }} mutate={mutate}></GenericTable>
        </LocalizationProvider>
      </div>
    </div>
  );
};

export default ClinicsTable;

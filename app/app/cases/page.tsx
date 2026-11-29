'use client';

import { MRT_PaginationState } from 'material-react-table';
import { useState } from 'react';
import { $Cases, Cases } from '@/types/schema';
import useSWR from 'swr';
import { createClient } from '@/utils/supabase/client';
import GenericTable from './(components)/GenericTAble';
import { Metadata } from 'next';
import { getPagination } from '@/utils/supabase/range';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import 'dayjs/locale/fr';
import useNetwork from '@/utils/hooks/useNetwork';
import { useSearchParams } from 'next/navigation';

// export const metadata: Metadata = {
//   title: "Cas | Prothesus",
// };

const CasesTable = () => {
const searchParams = useSearchParams() 
const search = searchParams.get('search')
console.log("############### Search #################",search)
const isOnline = useNetwork()
  const supabase = createClient();
  const [pagination, setPagination] = useState<MRT_PaginationState>({
    pageIndex: 0,
    pageSize: 5, //customize the default page size
  });
  const { data, error, isLoading } = useSWR('/test00/cases', async () => {
    const { from, to } = getPagination(pagination.pageIndex+1,pagination.pageSize);
    if(!isOnline) return;
    const { data, error } = await supabase.from("cases").select(
      `
      *,
      clinic:clinic_id(name),
      laboratory:laboratory_id(*),      
      odonto:cases_acts(*),
      files:cases_drive_files(*)`
      // comments:cases_comments(*,user_info:user(first_name,last_name)),
    )
    // .range(from,to)
    // eslint-disable-next-line no-console
    console.log("cases", data);
    if (!error)
      return data
    else return []

  },{ });


  return (
    <div className="grid">
      <div className="col-12">
      <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="fr">
        <GenericTable<Cases> data_={data} extra={search} isLoading={isLoading} error={error} data_type={$Cases} pagination={{ "set": setPagination, "pagi": pagination }}></GenericTable>
        </LocalizationProvider>
      </div>
    </div>
  );
};

export default CasesTable;

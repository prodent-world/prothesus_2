'use client';

import { MRT_PaginationState } from 'material-react-table';
import { useState } from 'react';
import { $Laboratories, Laboratories, } from '@/types/schema';
import useSWR from 'swr';
import { createClient } from '@/utils/supabase/client';

const LaboratoriesTable = () => {

  const supabase = createClient();

  const { data, error, isLoading,mutate} = useSWR('/test0/labs', async () => {
    const { data, error } = await supabase.from("laboratories").select(
      `
      *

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

  if (isLoading) return (<div>Loading ...</div>)
  return (
    <div className="grid">

      <div className="col-12">
      
      </div>
    </div>
  );
};

export default LaboratoriesTable;

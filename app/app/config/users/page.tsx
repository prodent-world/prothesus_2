'use client';

import { MRT_PaginationState } from 'material-react-table';
import { useMemo, useState } from 'react';
import { $CasesPayments, $Patients, $Users, CasesPayments, Clinics, Laboratories, Patients, Users } from '@/types/schema';
import useSWR from 'swr';
import { createClient } from '@/utils/supabase/client';
import GenericTable from './(components)/GenericTAble';

const UsersTable = () => {

  const supabase = createClient();


  const { data, error, isLoading,mutate} = useSWR('/test0/users', async () => {
    const { data, error } = await supabase.from("users_profiles").select(`*,role:users_roles(*),clinic:clinic_id(*),laboratory:laboratory_id(*)`)
    // eslint-disable-next-line no-console
    console.log("users", data);
    if (!error)
      return data
    else return []

  });
  const { data: clinics_data, error: clinics_error, isLoading: clinics_isLoading } = useSWR('/test0/clinics', async () => {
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
const { data: labs_data, error: labs_error, isLoading: labs_isLoading } = useSWR('/test0/labs', async () => {
    const { data, error } = await supabase.from("laboratories").select(
        `
       *
        `
    )
    // eslint-disable-next-line no-console
    console.log("labs", data);
    if (!error)
        return data
    else return []

});
  const [pagination, setPagination] = useState<MRT_PaginationState>({
    pageIndex: 0,
    pageSize: 5, //customize the default page size
  });
  const clinics_list:  Clinics[]  = useMemo(
    () =>  {      
      return clinics_data!
    },
    [clinics_data]
);
const labs_list:  Laboratories[]  = useMemo(
    () => labs_data!//?.push({ created_at: null, id: 0, name: '' })
    ,
    [labs_data]
);
  if (isLoading || clinics_isLoading || labs_isLoading) return (<div>Loading ...</div>)
  return (
    <div className="grid">

      <div className="col-12">
        {/* <div className="card"> */}
        {/* <h5>Missions</h5> */}
        <GenericTable<Users> extra_data={{labs:labs_list,clinics:clinics_list}} data_={data} isLoading={isLoading} error={error} data_type={$Users} pagination={{ "set": setPagination, "pagi": pagination }} mutate={mutate}></GenericTable>
        {/* </div> */}
      </div>
    </div>
  );
};

export default UsersTable;

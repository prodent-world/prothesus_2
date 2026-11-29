'use client';

import { MRT_PaginationState } from 'material-react-table';
import { useEffect, useState } from 'react';
import { $Users,Users, } from '@/types/schema';
import useSWR from 'swr';
import { createClient } from '@/utils/supabase/client';
import GenericTable from './(components)/GenericTAble';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AuthSession } from '@supabase/supabase-js';
import { useAuth } from '@/layout/context/authcontext';

const CollaboratorsTable = () => {
  const {user} = useAuth()
  const supabase = createClient();

  // const [supaSession, setSupaSession] = useState<AuthSession | null>(null);
  //   useEffect(() => {
  //       const getSession = async () => {
  //           const { data, error } = await supabase.auth.getSession()
  //           if (data.session) {
  //               setSupaSession(data.session)
  //               console.log("~~~~~~~~~~~~~~~~~~~~~~~~~@@@@@@@@", data.session)
  //           }
  //       }
  //       getSession()
  //   }, [])
  const { data, error, isLoading, mutate } = useSWR('/test0/users_profiles_', async () => {
    const { data, error } = await supabase.from("users_profiles").select(
      `
        *,
        role:users_roles(*),
        laboratory:laboratory_id(name),
        clinic:clinic_id(name)
      `
    ).eq('laboratory_id',user?.app_metadata.laboratory)
    // eslint-disable-next-line no-console
    console.log("users_profiles", data,user?.app_metadata.laboratory);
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
          <GenericTable<Users> data_={data} isLoading={isLoading} error={error} data_type={$Users} pagination={{ "set": setPagination, "pagi": pagination }} mutate={mutate}/>
        </LocalizationProvider>
      </div>
    </div>
  );
};

export default CollaboratorsTable;

'use client';

import { $CasesComments, CasesComments } from '@/types/schema';
import { createClient } from '@/utils/supabase/client';
import useSWR from 'swr';
import GenericTable from '../(components)/GenericTAble';
import { useState } from 'react';
import { MRT_PaginationState } from 'material-react-table';

const TableDemo = () => {
    const supabase = createClient()
    const { data, error, isLoading } = useSWR('/test0/cases_comments', async () => {
        const { data, error } = await supabase.from("cases_comments").select(`*`)
        console.log("cases_comments", data);
        if (!error)
            return data
        else return []
    });
    
    const [pagination, setPagination] = useState<MRT_PaginationState>({
        pageIndex: 0,
        pageSize: 5, //customize the default page size
    });
    
    if (isLoading) return (<div></div>)
    return (
        <div className="grid">
            <div className="col-12">
                {/* <div className="card"> */}
                {/* <h5>Missions</h5> */}
                <GenericTable<CasesComments> data_={data} isLoading={isLoading} data_type={$CasesComments} error={error} pagination={{ "set": setPagination, "pagi": pagination }}></GenericTable>
                {/* </div> */}
            </div>
        </div>
    );
};

export default TableDemo;

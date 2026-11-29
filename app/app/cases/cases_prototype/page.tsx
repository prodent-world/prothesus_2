'use client';

import useSWR from "swr";
import GenericTable from "../(components)/GenericTAble";
import { createClient } from "@/utils/supabase/client";
import { $Cases, Cases } from '@/types/schema';
import { MRT_PaginationState } from "material-react-table";
import { useState } from "react";

const TableDemo = () => {
    const supabase = createClient();
    const [pagination, setPagination] = useState<MRT_PaginationState>({
        pageIndex: 0,
        pageSize: 5, //customize the default page size
    });

    const { data, error, isLoading, mutate } = useSWR('/test0/cases/progress', async () => {
        const { data, error } = await supabase.from("cases").select(
            `
        *,
        clinic:clinic_id(name),
        laboratory:laboratory_id(*),
        comments:cases_comments(*,user_info:user(first_name,last_name)),
        odonto:cases_acts(*),
        files:cases_drive_files(*)
            `
        ).eq('status', "Livraison PMMA")
        // eslint-disable-next-line no-console
        console.log("cases Livraison", data);
        if (!error)
            return data
        else return []

    });
    if (isLoading) return (<div></div>)
    return (
        <div className="grid">
            <div className="col-12">
                {/* <div className="card"> */}
                {/* <h5>Missions</h5> */}
                <GenericTable data_={data} isLoading={isLoading} error={undefined} data_type={$Cases} pagination={{ "set": setPagination, "pagi": pagination }}  ></GenericTable>
                {/* </div> */}
            </div>
        </div>
    );
};

export default TableDemo;

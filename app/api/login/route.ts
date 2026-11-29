
import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

export async function POST(request: Request) {
   
        const { username, password } = await request.json();
        const supabase = createClient();
        let email = username
        console.log('form:', { email, password })
        // console.log(supabase)
        const { error,data } = await supabase.auth.signInWithPassword({
            email,
            password,
          });

        console.log("API ROUTE ##################",email,password, error,request.url)
        
    
        // if (error) return new Response(
        //     JSON.stringify({ error: error.message || error.toString() }),
        //     {
        //         status: 500,
        //         headers: {
        //             'Content-Type': 'application/json',
        //         },
        //     }
        // )
         return NextResponse.json(data);
    
}
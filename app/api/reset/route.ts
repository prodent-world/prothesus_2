import { NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';

export async function POST(request: Request) {
    const { username } = await request.json();
    // create client with service key to use auth
    const supabase = createClient();
    let email = username;
    console.log('form:', { email });
    // console.log(supabase)
    const { error, data } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `http://localhost:3000/reset` });

    console.log('API ROUTE ######### resetPasswordForEmail #########', email, error, request.url);

    return NextResponse.json(data);
}

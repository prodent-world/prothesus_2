import ability from "@/app/ability";
import { CookieOptions, createServerClient } from "@supabase/ssr";
import { type NextRequest, NextResponse } from "next/server";

export const updateSession = async (request: NextRequest) => {

  let response = NextResponse.next({
    request: {
      headers: request.headers,
      
    },
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return request.cookies.get(name)?.value
        },
        set(name: string, value: string, options: CookieOptions) {
          request.cookies.set({
            name,
            value,
            ...options,
          })
          response = NextResponse.next({
            request: {
              headers: request.headers,
            },
          })
          response.cookies.set({
            name,
            value,
            ...options,
          })
        },
        remove(name: string, options: CookieOptions) {
          request.cookies.set({
            name,
            value: '',
            ...options,
          })
          response = NextResponse.next({
            request: {
              headers: request.headers,
            },
          })
          response.cookies.set({
            name,
            value: '',
            ...options,
          })
        },
      },
    }
  )
  const user = await supabase.auth.getSession()
  // if(user.error) return response;
  // console.log(user)
  console.log("+++++++++++++++++++++++++++++++++++++++++++",request.url,ability.can('read',request.url))
  if ( user.data.session && request.nextUrl.pathname==='/') {
    return NextResponse.redirect(new URL('/app', request.url))
  }
  if ( !user.data.session && request.nextUrl.pathname.startsWith('/app')) {
    return NextResponse.redirect(new URL('/', request.url))
  }
  // const url = request.nextUrl.clone()
  // url.pathname = '/app/config'
  // if(ability.cannot('read','config') ) {
  //   return NextResponse.redirect(url)
  // }
  return response;


};

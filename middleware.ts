import { NextRequest, NextResponse } from 'next/server';
// import db from "./utils/pb";
import { updateSession } from './utils/supabase/middleware';

// export async function middleware(request: NextRequest) {
//     console.log(`[middleware] ${request.method} ${request.url}`);
//     const isLoggedIn = await db.isAuthenticated(request.cookies as any);
//     //const user = await db.getUser(request.cookies as any);
//     console.log(`[middleware] isLoggedIn ${isLoggedIn}`)
//     // console.log(`[middleware] User Roles count ${(await db.getUserRoles(request.cookies as any)).length}`)
//     // console.log(request.nextUrl.pathname,request.nextUrl.pathname.startsWith("/"))
//     if (request.nextUrl.pathname && request.nextUrl.pathname=="/") {
//         if (isLoggedIn) {
//             return NextResponse.redirect(new URL("/dashboard", request.url));
//         }
//         return;
//     }

//     if (!isLoggedIn) {
//       // console.log('heeheheheh')
//         return NextResponse.redirect(new URL("/", request.url));
//     }
//     // user is loggedIn

//     // switch (user.roles) {
//     //     case "Agent":

//     //         break;

//     //     default:
//     //         break;
//     // }
//     return NextResponse.next();
// }
export async function middleware(request: NextRequest) {
    //TODO Move public urls to .env
    const res = NextResponse.next();
    const public_urls = ['/reset'];
    if (public_urls.includes(request.nextUrl.pathname)) {
        return res;
    }
    return await updateSession(request);
}

export const config = {
    matcher: ['/((?!api|_next/static|_next/image|favicon.ico|images).*)']
};

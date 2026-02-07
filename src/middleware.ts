import { getToken } from 'next-auth/jwt'
import { NextRequest, NextResponse } from 'next/server'
export async function middleware(req: NextRequest) {
    const pathname = req.nextUrl.pathname
    // jo hamesha dikkkhe hai 
    const publicPathname = ['/login', '/register', 'api/auth'
        , "/favicon.ico", "_next"
    ]

    if (publicPathname.some((path) => pathname.startsWith(path))) {
        return NextResponse.next()
    }
    else {
        const token = await getToken({
            req,
            secret: process.env.NEXTAUTH_SECRET
        })
        if (!token) {
            const loginurl = new URL('/login', req.url)
            loginurl.searchParams.set('callbackUrl', req.url)
            return NextResponse.redirect(loginurl)
        }
        return NextResponse.next()
    }
}
//kis kis per chalna hai 

export const config = {
    matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
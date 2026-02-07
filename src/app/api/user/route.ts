import { NextRequest } from "next/server";
import connectdB from  "@/lif/db" ;
import { getServerSession } from "next-auth";
import authOptions from "@/lif/auth";
import { NextResponse } from "next/server";
import User from "@/model/user.model";
export async function GET(req : NextRequest){
    try {
        await connectdB()
        const session = await getServerSession(authOptions)
        if(!session || !session.user.email || !session.user.id){
            return NextResponse.json({
                message : "Unauthorized",
                status : 401
            }, { status : 401 })
        }
        const user = await User.findById(session.user.id).select("-password")
        if(!user){
            return NextResponse.json({
                message : "User not found",
                status : 404
            }, { status : 404 })
        }
        return NextResponse.json({
            user,
            message : "User fetched successfully",
            status : 200
        })
    } catch (error) {
        console.log(error)
        return NextResponse.json({
            message : "Internal Server Error",
            status : 500
        }, { status : 500 })
    }
}
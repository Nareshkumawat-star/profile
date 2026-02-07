import uploadoncloudinary from "@/lif/cloudinary"
import { NextResponse, NextRequest } from "next/server"
import { getServerSession } from "next-auth"
import connectDB from "@/lif/db"
import User from "@/model/user.model"
import authOptions from "@/lif/auth"

export async function POST(request: NextRequest) {
    try {
        await connectDB();
        const session = await getServerSession(authOptions);
        if (!session) {
            return NextResponse.json({
                message: "Unauthorized",
                status: 401
            }, { status: 401 })
        }
        const formData = await request.formData()
        const name = formData.get("name") as string
        const file = formData.get("file") as File
        let image_Url;
        if (file) {
            const uploadedUrl = await uploadoncloudinary(file)
            if (uploadedUrl) {
                image_Url = uploadedUrl
            }
        }

        const updateData: { name: string; image?: string } = { name };
        if (image_Url) {
            updateData.image = image_Url;
        }

        const user = await User.findByIdAndUpdate(session.user.id, updateData, { new: true })

        if (!user) {
            return NextResponse.json({
                message: "User not found",
                status: 404
            }, { status: 404 })
        }
        return NextResponse.json({
            user,
            message: "User updated successfully",
            status: 200
        })
    }
    catch (error) {
        console.error("Error in edit profile:", error)
        return NextResponse.json({
            message: "Internal Server Error",
            status: 500
        }, { status: 500 })
    }
}
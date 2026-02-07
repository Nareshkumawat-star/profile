import { v2 as cloudinary, UploadStream } from 'cloudinary';
import { UploadApiResponse } from 'cloudinary';
import { UploadResponseCallback } from 'cloudinary';
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});
const uploadoncloudinary = async (file: Blob): Promise<string | null> => {
    if (!file) return null
    try {
        const arrayBuffer = await file.arrayBuffer()
        const buffer = Buffer.from(arrayBuffer)


        return new Promise((resolve, reject) => {
            const uplaodstream = cloudinary.uploader.upload_stream(
                {

                    resource_type: "auto",

                },
                (error: any, result: any) => {
                    if (error) {
                        reject(error)
                    }
                    else {
                        resolve(result?.secure_url)
                    }
                }
            )
            uplaodstream.end(buffer)
        })
    }
    catch (error) {
        console.log(error)
        return null
    }
}

export default uploadoncloudinary;
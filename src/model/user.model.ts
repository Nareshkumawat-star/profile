import mongoose from "mongoose";    

 interface IUser  {
    id : mongoose.Types.ObjectId;
    name: string;
    email: string;
    password: string;
    image?: string;
    createdAt?: Date;
    updatedAt?: Date;
}

const Userschema = new mongoose.Schema<IUser>(
    {
        name: { type: String, required: true },
        email: { type: String, required: true, unique: true },
        password: { type: String, required: true },
        image: { type: String },
    },
    { timestamps: true }
);

const UserModel =mongoose.models.User || mongoose.model<IUser>("User", Userschema);
export default UserModel;

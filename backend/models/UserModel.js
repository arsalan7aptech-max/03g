import { mongoose } from 'mongoose';

const UserSchema = new mongoose.Schema({
    username: String,
    email:String,
    password:String,
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    }
})

const UserModel = mongoose.model("Userss",UserSchema);

export default UserModel;

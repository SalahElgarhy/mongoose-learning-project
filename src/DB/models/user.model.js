import { match } from "assert";
import mongoose, { model, Schema} from "mongoose";
import { type } from "os";

const userShema = new Schema({
    name: {type: String, required: true },
    email: { type: String, required: true, unique: true , lowercase: true , match: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,6}$/ },
    password: { type: String, required: true },
    age: {
        type: Number, 
        validate: {
            validator: (value) => {
                return value >= 18 && value <= 65;
            },
            message: "Age must be between 18 and 65"
        }
    },
    isConfirmed: { type: Boolean, default: false },
    
    
}, {
    timestamps: true
});




const User = model("User", userShema);

export default User;
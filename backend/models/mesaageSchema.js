import mongoose from "mongoose";
import validator from "validator";

const messageSchema = new mongoose.Schema({
    firstName:{
        type: String,
        required: true,
        minLength : [3, "First Name must contain at least 3 charaters"]
    },
    lastName:{
        type: String,
        required: true,
        minLength : [3, "Last Name must contain at least 3 charaters"]
    },
    email:{
        type: String,
        required: true,
        validate:[validator.isEmail, "Please provide a valid email"]
    },
    phone:{
        type: String,
        required: true,
        minLength : [11, "Phone must contain at least 11 digits"],
        maxLength : [11, "Phone must contain at least 11 digits"]

    },
    message:{
        type: String,
        required: true,
        minLength : [10, "Message must contain at least 10 Characters"],

    },
});

export const Message = mongoose.model("Message", messageSchema);

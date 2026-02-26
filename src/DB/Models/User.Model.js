import mongoose  from "mongoose";

const userSchema = new mongoose.Schema(
    {
        name : {
            type: String , 
            required : true,
        },
        email: {
            type: String , 
            required : true,
            unique : true,
        },
        password : {
            type: String , 
            required : true,
        },
        phone : {
            type: String , 
            required : true,
        },
        age : {
            type: Number , 
            minLength : [ 18 , '(Must be between 18 and 60)'],
            maxLength : [ 60 , '(Must be between 18 and 60)'],
        },
    },
);

const userModel = mongoose.model("User"  , userSchema);
export default userModel;
import mongoose from "mongoose";
const notesSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            validate: {
                validator: function (value) {
                    return value !== value.toUpperCase() || value !== value.toLowerCase();
                },
                message: function (prop) {
                    return `${prop.path} cannot be entirely uppercase`;
                }
            }
        },
        content: {
            type: String,
            required: true,
        },
        userId: {
            
                type: mongoose.Schema.Types.ObjectId,
                ref: "User",
                required: true,
            
        },
    },
    {
        timestamps: true
    },
);
const notesModel = mongoose.model("Note", notesSchema);
export default notesModel;
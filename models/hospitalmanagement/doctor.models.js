import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true 
    },
    salary: {
        type: String,
        required: true 
    },
    qualification: {
        type: String,
        required: true 
    },
    experienceinyears: {
        type: Number,
        required: true,
        defualt: 0 
    },
    worksinhospitals: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "hospital",
}]
},{timestamps:true});

export const doctor = mongoose.model("doctor", doctorSchema);
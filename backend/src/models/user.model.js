import mongoose, { Schema } from 'mongoose';
import bcrypt from  "bcryptjs";
const UserSchema = new Schema(
    {
        username :{
            type: String,
            required: true,
            unique: true,
            trim: true,
            lowercase : true,
            minLength : 1,
            maxLength : 30
        },
        password:{
            type: String,
            required: true,
            minLength : 6,
            maxLength : 50
        },

        email : {
            type: String,
            required: true,
            unique: true,
            trim: true,
            lowercase : true,
            match: [/.+\@.+\..+/, 'Please fill a valid email address']
        }
        },
        {
            timestamps: true
        }
    
);

// Hash password before saving
UserSchema.pre("save", async function (next) {
    if (!this.isModified("password")) {
        return;
    }
    this.password = await bcrypt.hash(this.password, 10);
        
});

// Method to compare passwords
UserSchema.methods.comparePassword = async function (password) {
    return await bcrypt.compare(password, this.password);
};
export const User = mongoose.model("User", UserSchema);
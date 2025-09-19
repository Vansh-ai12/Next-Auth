import { connectDB } from "@/dbConnection/dbConnect";

import { NextRequest, NextResponse } from "next/server";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";
connectDB();

export async function GET(request) {
    try{

        const response = NextResponse.json({
            message:"Logout SuccessFully",
            success:true
        })

        response.cookies.set("token","",{
            httpOnly:true,
            expires: new Date(0),
        }, );

        return response;


    }catch(error){
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
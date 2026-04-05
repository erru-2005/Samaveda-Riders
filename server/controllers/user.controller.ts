require("dotenv").config();
import { NextFunction, Request, Response } from "express";
import twilio from "twilio";
import prisma from "../utils/prisma";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";
import { sendToken } from "../utils/send-token";
const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const client = twilio(accountSid, authToken, {
  lazyLoading: true,
});

// register new user
export const registerUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { phone_number } = req.body;
    const formattedPhoneNumber = phone_number.startsWith("+")
      ? phone_number
      : `+${phone_number}`;

    const otp = Math.floor(1000 + Math.random() * 9000).toString();

    const token = jwt.sign(
      { phone_number, otp },
      process.env.PHONE_ACTIVATION_SECRET!,
      { expiresIn: "5m" }
    );

    console.log("User Phone OTP for verification: ", otp);

    try {
      await client.messages.create({
        body: `Your Ridewave verification code is ${otp}`,
        from: process.env.TWILIO_PHONE_NUMBER,
        to: formattedPhoneNumber,
      });

      res.status(201).json({
        success: true,
        token,
      });
    } catch (error) {
      console.log(error);
      res.status(400).json({
        success: false,
        message: "Failed to send OTP",
      });
    }
  } catch (error) {
    console.log(error);
    res.status(400).json({
      success: false,
    });
  }
};

// verify otp
export const verifyOtp = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { phone_number, otp, token } = req.body;

    try {
      const decoded: any = jwt.verify(token, process.env.PHONE_ACTIVATION_SECRET!);

      console.log("User Received OTP: ", otp, " Expected OTP: ", decoded.otp);

      if (!decoded || String(decoded.otp) !== String(otp)) {
        return res.status(400).json({
          success: false,
          message: "OTP is incorrect or expired!",
        });
      }

      // is user exist
      const isUserExist = await prisma.user.findUnique({
        where: {
          phone_number: decoded.phone_number,
        },
      });
      if (isUserExist) {
        await sendToken(isUserExist, res);
      } else {
        // create account
        const user = await prisma.user.create({
          data: {
            phone_number: decoded.phone_number,
          },
        });
        res.status(200).json({
          success: true,
          message: "OTP verified successfully!",
          user: user,
        });
      }
    } catch (error) {
      console.log(error);
      res.status(400).json({
        success: false,
        message: "Your OTP is incorrect or expired!",
      });
    }
  } catch (error) {
    console.log(error);
    res.status(400).json({
      success: false,
    });
  }
};

// sending otp to email
export const sendingOtpToEmail = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email, name, userId } = req.body;

    const otp = Math.floor(1000 + Math.random() * 9000).toString();
    const user = {
      userId,
      name,
      email,
    };
    const token = jwt.sign(
      {
        user,
        otp,
      },
      process.env.EMAIL_ACTIVATION_SECRET!,
      {
        expiresIn: "30m",
      }
    );

    console.log("User Email OTP for verification: ", otp);

    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: parseInt(process.env.SMTP_PORT || "465"),
        secure: true,
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });

      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: email,
        subject: "Verify your email address!",
        html: `
          <p>Hi ${name},</p>
          <p>Your Ridewave verification code is ${otp}. If you didn't request for this OTP, please ignore this email!</p>
          <p>Thanks,<br>Ridewave Team</p>
        `,
      };

      await transporter.sendMail(mailOptions);

      res.status(201).json({
        success: true,
        token,
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
      console.log(error);
    }
  } catch (error) {
    console.log(error);
  }
};

// verifying email otp
export const verifyingEmail = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { otp, token } = req.body;

    const newUser: any = jwt.verify(
      token,
      process.env.EMAIL_ACTIVATION_SECRET!
    );

    console.log("User Received Email OTP: ", otp, " Expected Email OTP: ", newUser.otp);

    if (String(newUser.otp) !== String(otp)) {
      return res.status(400).json({
        success: false,
        message: "OTP is not correct or expired!",
      });
    }

    const { name, email, userId } = newUser.user;

    const user = await prisma.user.findUnique({
      where: {
        id: userId,
      },
    });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found!",
      });
    }

    if (user.email === null) {
      const updatedUser = await prisma.user.update({
        where: {
          id: userId,
        },
        data: {
          name: name,
          email: email,
        },
      });
      await sendToken(updatedUser, res);
    } else {
      await sendToken(user, res);
    }
  } catch (error: any) {
    console.log(error);
    if (error.name === "TokenExpiredError") {
      return res.status(400).json({
        success: false,
        message: "Your OTP is expired!",
      });
    }
    res.status(400).json({
      success: false,
      message: error.message || "Something went wrong!",
    });
  }
};

// get logged in user data
export const getLoggedInUserData = async (req: any, res: Response) => {
  try {
    const user = req.user;

    res.status(201).json({
      success: true,
      user,
    });
  } catch (error) {
    console.log(error);
  }
};

// getting user rides
export const getAllRides = async (req: any, res: Response) => {
  const rides = await prisma.rides.findMany({
    where: {
      userId: req.user?.id,
    },
    include: {
      driver: true,
      user: true,
    },
  });
  res.status(201).json({
    rides,
  });
};

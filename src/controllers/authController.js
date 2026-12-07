import { prisma } from "../config/db.js";
import bcrypt from  "bcryptjs"
import generateJwtToken from "../utils/generateToken.js";

const register = async (req, res) => {
  const { email, password, name } = req.body;

  const userExist = await prisma.user.findUnique({
    where: { email: email },
  });

  if (userExist) {
    return res
      .status(400)
      .json({
        status:"failed",        
        error: "User already exists with this email" 
    });
  }

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  const user = await prisma.user.create({
    data: {
        name, email, password:hashedPassword
    }
  })

  
  const token = generateJwtToken(user.id, res);
  res.status(201).json({
    status: "success",
    data: {
        user: {
            id: user.id,
            name:  name,
            email: email 
        },
        token,
    }
  })
};

const login = async (req, res) => {
  const {password, email } = req.body;

  const user = await prisma.user.findUnique({
    where: {email: email }
  })
  
  if (!user) {
    return res.status(401).json({
      status:"failed",
      error:"User email or password is incorrect"
    })
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    return res.status(401).json({
      status:"failed",
      error:"User email or password is incorrect"
    })
  }

  const token = generateJwtToken(user.id, res);

    res.status(201).json({
    status: "success",
    data: {
        user: { id: user.id, email: email},
        token
    }
  })

}

const logout = async (req, res) => {
  res.cookie("jwt", "", {
    httpOnly: true,
    expires: new Date(0)
  });

  await res.status(200).json({
    status:"successful",
    message:"Logged out successfully"
  })
} 

export { register, login, logout };

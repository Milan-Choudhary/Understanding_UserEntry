const admin = require("firebase-admin");

require("dotenv").config();

if (!admin.apps.length) {
admin.initializeApp({
    projectId: process.env.FIREBASE_PROJECT_ID
});
}

async function verifyToken(req,res,next){

try{

const authHeader = req.headers.authorization || "";

const token = authHeader.startsWith("Bearer ")
? authHeader.slice(7)
: authHeader;

if (!token) {
return res.status(401).json({
message:"Unauthorized"
});
}

const decoded =
await admin.auth().verifyIdToken(
token
);

req.user = decoded;

next();

}

catch(err){

res.status(401).json({
message:"Unauthorized",
error: err.message
});

}

}

module.exports = verifyToken;

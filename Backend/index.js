import e from "express"
import { collectionname, connection } from "./dbConfig.js";
import cors from "cors"
import { ObjectId } from "mongodb";
import jwt, { decode } from "jsonwebtoken"
import dotenv from "dotenv"
dotenv.config();
// import cookieParser from "cookie-parser"

const app = e();

app.use(e.json());
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}
));

// app.use(cookieParser());

const db = await connection();
const collection = db.collection(collectionname);



app.post("/signup", async (req, res) => {
    const userData = req.body;

    const collection = db.collection('users');

    if (userData.email && userData.password) {

        const result = await collection.insertOne(userData);

        jwt.sign(userData, process.env.JWT_SECREATE_KEY, { expiresIn: '5d' }, (err, token) => {
            res.send({
                msg: "Done",
                success: true,
                token,
                result
            });
        });
    }
    else {
        res.send({
            msg: "Failed",
            success: false
        });
    }

})


app.post("/login", async (req, res) => {
    const userData = req.body;

    const collection = db.collection('users');

    if (userData.email && userData.password) {

        const result = await collection.findOne({ email: userData.email, password: userData.password });
        if (result) {
            jwt.sign(userData, process.env.JWT_SECREATE_KEY, {expiresIn: '5d' }, (err, token) => {
                res.send({
                    msg: "Login Done",
                    success: true,
                    token
                });
            });
        }
        else {
            res.send({
                msg: "user not found",
                success: false
            })
        }
    }
    else {
        res.send({
            msg: "Failed",
            success: 500
        });
    }

})




app.post("/add",verifyIwt, async (req, res) => {

    const result = await collection.insertOne(req.body);

    if (result) {
        res.send({
            message: "ok",
            status: "200",
            result
        })
    }
    else {
        res.send({
            message: "failed",
            status: "500"
        })
    }
})

app.get("/",verifyIwt, async (req, res) => {
    
    const Taskdata = await collection.find().toArray();
    res.send({ Taskdata });
})




app.delete("/delete/:id", verifyIwt,async (req, res) => {

    const result = await collection.deleteOne({ _id: new ObjectId(req.params.id) });
    if (result) {
        res.send({ result });
    }
    else {
        res.send("failed to delete");
    }
})

app.delete("/delete-multi",verifyIwt, async (req, res) => {

    console.log(req.body);
    let Ids = req.body;
    const deleteIDs = Ids.map((id) => new ObjectId(id))

    const result = await collection.deleteMany({ _id: { $in: deleteIDs } });

    if (result) {
        res.send({
            success: true,
            status: "200",
            result
        })
    }
    else {
        res.send("filed to delete");
    }
})

app.get("/update/:id",verifyIwt, async (req, res) => {
    const result = await collection.findOne({ _id: new ObjectId(req.params.id) });
    console.log(result);

    res.send({
        message: "ok",
        status: "200",
        result
    })
})

app.put("/update/:id",verifyIwt, async (req, res) => {
    const { _id, ...updateData } = req.body

    const filter = { _id: new ObjectId(req.params.id) };
    const update = { $set: updateData };
    const result = await collection.updateOne(filter, update);
    if (result) {
        res.send({ message: "getting data", success: true, result });
    }
    else {
        res.send({ message: "failed to put", success: false, result });
    }
})


function verifyIwt(req,res,next) {
    // console.log(req.headers.cookie);
    const token = req.headers.cookie ;
        jwt.verify(token, process.env.JWT_SECREATE_KEY,(err,decoded)=>{
        if(err){
            // console.log("error");
            res.send({
                msg:"not valid token",
                success:false
            })
            return
        }
        // console.log(decoded);    
        
        next();
    });
    
}

app.listen(process.env.PORT);
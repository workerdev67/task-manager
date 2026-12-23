import jwt from "jsonwebtoken"

export const verifyToken = async(req , res , next) => {
    try {
        let header = req.headers.authorization
        console.log("upcoming header is :- ",header);

        const seprate = header.split(" ")[1]
        console.log(seprate);

        if(!seprate){
            return res.status(500).json({
                "message" : "Internal server error"
            })
        }

        const verify = await jwt.verify(seprate , process.env.JWT_SECRET)
        console.log("V token data is :- ",verify);

        req.user = verify
        next()
    } catch (error) {
        console.error(error)
    }
}
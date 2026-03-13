import express from "express"

const app = express()
const PORT  = process.env.PORT || 5000


//body parser
app.use(express.json())
app.use(express.urlencoded({extends : true}))


const users = []


app.get("/api/health" , (request , response)=>{
    response.json({
        message : "SERVER OKAY!"
    })
})



app.post("/api/create-user" , (request , response)=>{
            try {

                const body = request.body
                users.push(body)

                response.json({
                    message : "user created!"
                })

            } catch (error) {
                    response.json({
                        message : error.message || "somthing went wrong!"
                    })
            }
})


app.get("/api/get-user" , (request , response)=>{
            try {

                response.json({
                    message : "fetch user",
                    data : users
                })

            } catch (error) {
                    response.json({
                        message : error.message || "somthing went wrong!"
                    })
            }
})






app.listen(PORT  , ()=>console.log(`server running on http://localhost:${PORT}`))
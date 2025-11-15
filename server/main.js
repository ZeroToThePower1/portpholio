import mongoose from 'mongoose'
import express from 'express'
import cors from 'cors'




const app = express()
const port = 3000

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

await mongoose.connect('mongodb://localhost:27017/newreq')

const userSchema = new mongoose.Schema({
    name:String,
    email:String,
    message:String,
    date:String
})

const User = mongoose.model('User', userSchema);

app.get('/', (req, res) => {
    res.send("hello world")
})

app.get("/received", async (req, res) => {
    try {
        const allData = await User.find({})
        res.json({
            status: 'success',
            count: allData.length,
            data: allData
        })
    } catch (error) {
        console.error('Error fetching data:', error)
        res.status(500).json({
            status: 'error',
            message: 'Failed to fetch data'
        })
    }
})

app.post('/data', (req, res) => {
    const recievedData = req.body
    console.log(recievedData)
    const newdata = new User({
        name:recievedData.name,
        email:recievedData.email,
        message: recievedData.message,
        date: recievedData.date
    })
    newdata.save()

    res.json({
        status: 'success',
        message: 'Data received successfully',
        data: recievedData
    })


})


app.listen(port, () => {
    console.log(`Server running on port ${port}`)
})



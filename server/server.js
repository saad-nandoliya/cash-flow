const express = require("express")
const app = express()
const cors = require("cors")
const bodyParser = require("body-parser")
const PORT = 7000

const category = require("./routes/category/categoryRoutes")
const member = require("./routes/member/memberRoute")
const user = require("./routes/user/userRoute")

// memberDashboard
const borrowPayment = require("./routes/memberDashboard/borrowPayment/borrowPaymentRoute")
const repayBorrow = require("./routes/memberDashboard/repayBorrow/repayBorrowRoute")
const fund = require("./routes/memberDashboard/fund/fundRoute")
const reFund = require("./routes/memberDashboard/Refund/reFundRoute")

// backup 
const backup = require('./routes/backup/backupRoute')

app.use(express.json())
app.use(cors())
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: true }))

// routes 
app.use("/", category)
app.use("/", member)
app.use("/", user)

// memberDashboard
app.use("/", borrowPayment)
app.use("/", repayBorrow)
app.use("/", fund)
app.use("/", reFund)

// backup
app.use("/", backup)

app.listen(PORT, () => {
    console.log(`SERVER CREATED ${PORT}`)
})
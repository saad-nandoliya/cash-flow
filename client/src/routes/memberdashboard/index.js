import React from 'react'
import DashboardRoute from '../../routes/memberdashboard/dashboard/DashboardRoute'
import BorrowPaymentRoute from './borrowPayment/BorrowPaymentRoute'
import RepayBorrowRoute from './repayBorrow/RepayBorrowRoute'
import FundRoute from './fund/FundRoute'
import ReFundRoute from './reFund/ReFundRoute'

const index = () => {
    return (
        <div>
            <DashboardRoute />
            <BorrowPaymentRoute />
            <RepayBorrowRoute />
            <FundRoute />
            <ReFundRoute />
        </div>
    )
}

export default index
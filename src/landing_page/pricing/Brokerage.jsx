import React from 'react';

function Brokerage() {
    return (
        <div className="container">
            <div className="row m-auto">
                <div className="col"></div>
                <div className="col-10" style={{ fontSize: "14px" }}>
                    <h2 className='fs-4 mb-4'>Charges explained</h2>
                    <div className="row">
                        <div className="col-lg-6">
                            <p className='fs-6'>Securities/Commodities transaction tax</p>
                            <p style={{ fontSize: "12px" }}>Tax by the government when transacting on the exchanges. Charged as above on both buy and sell sides when trading equity delivery. Charged only on selling side when trading intraday or on F&O.</p>

                            <p style={{ fontSize: "12px" }}>When trading at Zerodha, STT/CTT can be a lot more than the brokerage we charge. Important to keep a tab.</p>

                            <p className='fs-6'>Transaction/Turnover Charges</p>
                            <p style={{ fontSize: "12px" }}>Charged by exchanges (NSE, BSE, MCX) on the value of your transactions.</p>

                            <p style={{ fontSize: "12px" }}>BSE has revised transaction charges in XC, XD, XT, Z and ZP groups to ₹10,000 per crore w.e.f 01.01.2016. (XC and XD groups have been merged into a new group X w.e.f 01.12.2017)</p>

                            <p style={{ fontSize: "12px" }}>BSE has revised transaction charges in SS and ST groups to ₹1,00,000 per crore of gross turnover.</p>

                            <p style={{ fontSize: "12px" }}>BSE has revised transaction charges for group A, B and other non exclusive scrips (non-exclusive scrips from group E, F, FC, G, GC, W, T) at ₹375 per crore of turnover on flat rate basis w.e.f. December 1, 2022.</p>

                            <p className='fs-6'>Call & trade</p>
                            <p style={{ fontSize: "12px" }}>Additional charges of ₹50 per order for orders placed through a dealer at Zerodha including auto square off orders.</p>

                            <p className='fs-6'>Stamp charges</p>
                            <p style={{ fontSize: "12px" }}>Stamp charges by the Government of India as per the Indian Stamp Act of 1899 for transacting in instruments on the stock exchanges and depositories.</p>

                            <p className='fs-6'>Account with debit balance</p>
                            <p style={{ fontSize: "12px" }}>If the account is in debit balance, any order placed will be charged ₹40 per executed order instead of ₹20 per executed order.</p>

                        </div>
                        <div className="col-lg-6">
                            <p className='fs-6'>GST</p>
                            <p style={{ fontSize: "12px" }}>Tax levied by the government on the services rendered. 18% of ( brokerage + SEBI charges + transaction charges)</p>

                            <p className='fs-6'>SEBI Charges</p>
                            <p style={{ fontSize: "12px" }}>Charged at ₹10 per crore + GST by Securities and Exchange Board of India for regulating the markets.</p>

                            <p className='fs-6'>DP (Depository participant) charges</p>
                            <p style={{ fontSize: "12px" }}>₹15.34 per scrip (₹3.5 CDSL fee + ₹9.5 Zerodha fee + ₹2.34 GST) is charged on the trading account ledger when stocks are sold, irrespective of quantity.</p>
                            <p style={{ fontSize: "12px" }}>Female demat account holders (as first holder) will enjoy a discount of ₹0.25 per transaction on the CDSL fee..</p>
                            <p style={{ fontSize: "12px" }}>Debit transactions of mutual funds & bonds get an additional discount of ₹0.25 on the CDSL fee.</p>

                            <p className='fs-6'>Pledging charges</p>
                            <p style={{ fontSize: "12px" }}>₹30 + GST per pledge request per ISIN.</p>

                            <p className='fs-6'>AMC (Account maintenance charges)</p>
                            <p style={{ fontSize: "12px" }}>For BSDA demat account: Zero charges if the holding value is less than ₹4,00,000. To learn more about BSDA, <a href="" className='text-primary'>Click here</a></p>
                            <p style={{ fontSize: "12px" }}>For non-BSDA demat accounts: ₹300/year + 18% GST charged quarterly (90 days). To learn more about AMC, <a href="" className='text-primary'>Click here</a></p>

                            <p className='fs-6'>Corporate action order charges</p>
                            <p style={{ fontSize: "12px" }}>₹20 plus GST will be charged for OFS / buyback / takeover / delisting orders placed through Console.</p>

                            <p className='fs-6'>Trading using 3-in-1 account with block functionality</p>
                            <p style={{ fontSize: "12px" }}>
                                <li><span className='fw-semibold'>Delivery & MTF Brokerage:</span> 0.5% per executed order.</li>
                                <li><span className='fw-semibold'>Intraday Brokerage:</span>  0.05% per executed order.</li>
                            </p>
                        </div>
                    </div>
                    <p className='fs-6'>Disclaimer</p>
                    <p style={{ fontSize: "12px" }} className='pb-5 mb-lg-5'>
                        For Delivery based trades, a minimum of ₹0.01 will be charged per contract note. Clients who opt to receive physical contract notes will be charged ₹20 per contract note plus courier charges. Brokerage will not exceed the rates specified by SEBI and the exchanges. All statutory and regulatory charges will be levied at actuals. Brokerage is also charged on expired, exercised, and assigned options contracts. Free investments are available only for our retail individual clients. Companies, Partnerships, Trusts, and HUFs need to pay 0.1% or ₹20 (whichever is less) as delivery brokerage. A brokerage of 0.25% of the contract value will be charged for contracts where physical delivery happens. For netted off positions in physically settled contracts, a brokerage of 0.1% will be charged.
                    </p>
                </div>
                <div className="col"></div>
            </div>
        </div>
    );
}

export default Brokerage;
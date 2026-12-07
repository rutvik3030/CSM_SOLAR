import { useState } from 'react';

export default function EMICalculator() {
  const [cost, setCost] = useState(200000);
  const [downPay, setDownPay] = useState(40000);
  const [rate, setRate] = useState(8.5);
  const [tenure, setTenure] = useState(60);
  const [category, setCategory] = useState('residential');
  const [results, setResults] = useState(null);

  const calculate = () => {
    // Illustrative subsidy: 20% for residential, 0% for others
    const subsidyRate = category === 'residential' ? 0.20 : 0;
    const subsidyAmount = cost * subsidyRate;
    const netInvestment = cost - subsidyAmount;
    
    const loanAmount = Math.max(0, netInvestment - downPay);
    const monthlyRate = rate / 12 / 100;
    
    let emi = 0;
    if (loanAmount > 0 && monthlyRate > 0) {
      emi = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, tenure)) / (Math.pow(1 + monthlyRate, tenure) - 1);
    } else if (loanAmount > 0) {
      emi = loanAmount / tenure;
    }

    setResults({
      netInvestment: Math.round(netInvestment).toLocaleString('en-IN'),
      loanAmount: Math.round(loanAmount).toLocaleString('en-IN'),
      emi: Math.round(emi).toLocaleString('en-IN')
    });
  };

  return (
    <section className="section-padding bg-warm">
      <div className="container">
        <div className="text-center mb-5 reveal">
          <h2 className="display-5 fw-bold">Make Your Solar Investment More Affordable</h2>
          <p className="lead text-muted">Calculate your EMI and potential savings with subsidies.</p>
        </div>
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="calculator-card reveal">
              <div className="row g-4">
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Total System Cost (₹)</label>
                  <input type="number" className="form-control form-control-lg" value={cost} onChange={(e) => setCost(Number(e.target.value))} />
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Customer Category</label>
                  <select className="form-select form-select-lg" value={category} onChange={(e) => setCategory(e.target.value)}>
                    <option value="residential">Residential</option>
                    <option value="commercial">Commercial</option>
                    <option value="industrial">Industrial</option>
                  </select>
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Down Payment (₹)</label>
                  <input type="number" className="form-control form-control-lg" value={downPay} onChange={(e) => setDownPay(Number(e.target.value))} />
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Interest Rate (%)</label>
                  <input type="number" className="form-control form-control-lg" value={rate} onChange={(e) => setRate(Number(e.target.value))} step="0.1" />
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Loan Tenure</label>
                  <select className="form-select form-select-lg" value={tenure} onChange={(e) => setTenure(Number(e.target.value))}>
                    {[12, 24, 36, 48, 60].map(m => <option key={m} value={m}>{m} Months</option>)}
                  </select>
                </div>
                <div className="col-md-4 d-flex align-items-end">
                  <button className="btn btn-solar btn-lg w-100" onClick={calculate}>Calculate EMI</button>
                </div>
              </div>

              {results && (
                <div className="mt-4">
                  <div className="row g-3">
                    <div className="col-md-4"><div className="result-box"><h4>Net Investment</h4><div className="value">₹{results.netInvestment}</div></div></div>
                    <div className="col-md-4"><div className="result-box"><h4>Loan Amount</h4><div className="value">₹{results.loanAmount}</div></div></div>
                    <div className="col-md-4"><div className="result-box"><h4>Monthly EMI</h4><div className="value">₹{results.emi}</div></div></div>
                  </div>
                  <p className="text-muted mt-3 small">Subsidy eligibility varies. Residential customers may qualify for government schemes. Commercial and industrial projects are generally not eligible. This is an estimate; actual subsidy depends on current government policy and approval.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
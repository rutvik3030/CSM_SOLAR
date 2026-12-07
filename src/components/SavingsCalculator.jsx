import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function SystemRecommender() {
  const [bill, setBill] = useState(3000);
  const [area, setArea] = useState(500);
  const [results, setResults] = useState(null);

  const calculate = () => {
    // Assume a standard tariff to get consumption if not provided
    const monthlyUnits = bill / 8; 
    
    const dailyGenPerKw = 4;
    let recommendedSize = monthlyUnits / (30 * dailyGenPerKw);
    
    // Standard sizes array
    const sizes = [2, 3, 5, 10, 15, 20];
    let selectedSize = sizes.find(s => s >= recommendedSize) || 20;
    if (recommendedSize > 20) selectedSize = Math.ceil(recommendedSize);

    const panelWattage = 540;
    const panels = Math.ceil((selectedSize * 1000) / panelWattage);
    const areaNeeded = panels * 22; // approx sq.ft per panel
    const monthlyGen = selectedSize * dailyGenPerKw * 30;

    setResults({
      size: selectedSize,
      panels,
      areaNeeded,
      generation: Math.round(monthlyGen).toLocaleString('en-IN')
    });
  };

  return (
    <section className="section-padding bg-light-grey">
      <div className="container">
        <div className="text-center mb-5 reveal">
          <h2 className="display-5 fw-bold">Find the Perfect Solar System</h2>
          <p className="lead text-muted">Let us calculate the right system size for your property.</p>
        </div>
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="calculator-card reveal">
              <div className="row g-4">
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Monthly Electricity Bill (₹)</label>
                  <input type="number" className="form-control form-control-lg" value={bill} onChange={(e) => setBill(Number(e.target.value))} />
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Available Rooftop Area (sq.ft)</label>
                  <input type="number" className="form-control form-control-lg" value={area} onChange={(e) => setArea(Number(e.target.value))} />
                </div>
                <div className="col-12">
                  <button className="btn btn-solar btn-lg w-100" onClick={calculate}>Get Recommendation</button>
                </div>
              </div>

              {results && (
                <div className="mt-4">
                  <div className="row g-3">
                    <div className="col-md-6"><div className="result-box"><h4>Recommended Size</h4><div className="value">{results.size} kW</div></div></div>
                    <div className="col-md-6"><div className="result-box"><h4>Panel Quantity</h4><div className="value">{results.panels} panels</div></div></div>
                    <div className="col-md-6"><div className="result-box"><h4>Rooftop Area Needed</h4><div className="value">{results.areaNeeded} sq.ft</div></div></div>
                    <div className="col-md-6"><div className="result-box"><h4>Monthly Generation</h4><div className="value">{results.generation} kWh</div></div></div>
                  </div>
                  <Link to="/contact" className="btn btn-solar w-100 mt-4">Request This Solar System</Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
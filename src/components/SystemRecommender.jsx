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

}
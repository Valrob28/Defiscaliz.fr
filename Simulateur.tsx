import React, { useState, useEffect, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Upload, Download, Calculator, TrendingUp, DollarSign, BarChart3 } from 'lucide-react';

const Simulateur = () => {
  const [selectedMarket, setSelectedMarket] = useState('SP500');
  const [selectedStock, setSelectedStock] = useState('');
  const [investmentAmount, setInvestmentAmount] = useState(10000);
  const [startYear, setStartYear] = useState(2020);
  const [mode, setMode] = useState<'demo' | 'custom'>('demo');
  const [csvData, setCsvData] = useState<any[]>([]);
  const [customFileName, setCustomFileName] = useState('');

  // Données de démonstration
  const demoData = {
    SP500: {
      stocks: ['Apple (AAPL)', 'Microsoft (MSFT)', 'Amazon (AMZN)', 'Google (GOOGL)', 'Tesla (TSLA)'],
      historicalData: {
        'Apple (AAPL)': [
          { year: 2020, value: 10000 },
          { year: 2021, value: 13565 },
          { year: 2022, value: 11245 },
          { year: 2023, value: 17890 },
          { year: 2024, value: 22340 }
        ],
        'Microsoft (MSFT)': [
          { year: 2020, value: 10000 },
          { year: 2021, value: 15240 },
          { year: 2022, value: 12880 },
          { year: 2023, value: 19560 },
          { year: 2024, value: 24780 }
        ]
      }
    },
    Nasdaq: {
      stocks: ['NVIDIA (NVDA)', 'Meta (META)', 'Adobe (ADBE)', 'Netflix (NFLX)', 'Zoom (ZM)'],
      historicalData: {
        'NVIDIA (NVDA)': [
          { year: 2020, value: 10000 },
          { year: 2021, value: 23450 },
          { year: 2022, value: 15670 },
          { year: 2023, value: 45230 },
          { year: 2024, value: 78990 }
        ]
      }
    },
    Euronext: {
      stocks: ['ASML', 'LVMH', 'SAP', 'Total Energies', 'L\'Oréal'],
      historicalData: {
        'LVMH': [
          { year: 2020, value: 10000 },
          { year: 2021, value: 14560 },
          { year: 2022, value: 10890 },
          { year: 2023, value: 16780 },
          { year: 2024, value: 19240 }
        ]
      }
    }
  };

  // Calcul des performances
  const calculatedData = useMemo(() => {
    let data: any[] = [];
    
    if (mode === 'demo' && selectedStock) {
      const stockData = demoData[selectedMarket as keyof typeof demoData]?.historicalData[selectedStock];
      if (stockData) {
        const startIndex = stockData.findIndex(d => d.year >= startYear);
        if (startIndex !== -1) {
          const baseValue = stockData[startIndex].value;
          data = stockData.slice(startIndex).map(d => ({
            year: d.year,
            value: (d.value / baseValue) * investmentAmount,
            originalValue: d.value
          }));
        }
      }
    } else if (mode === 'custom' && csvData.length > 0) {
      // Traitement des données CSV personnalisées
      data = csvData.map((row, index) => ({
        year: startYear + index,
        value: investmentAmount * (row.Close / csvData[0].Close),
        originalValue: row.Close
      }));
    }

    return data;
  }, [selectedMarket, selectedStock, investmentAmount, startYear, mode, csvData]);

  const performance = useMemo(() => {
    if (calculatedData.length < 2) return null;
    
    const initialValue = calculatedData[0].value;
    const finalValue = calculatedData[calculatedData.length - 1].value;
    const years = calculatedData.length - 1;
    
    const totalReturn = ((finalValue - initialValue) / initialValue) * 100;
    const cagr = (Math.pow(finalValue / initialValue, 1 / years) - 1) * 100;
    
    return {
      initialValue,
      finalValue,
      totalReturn,
      cagr,
      years
    };
  }, [calculatedData]);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type === 'text/csv') {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        const rows = text.split('\n').slice(1); // Skip header
        const parsedData = rows.map(row => {
          const [date, open, high, low, close, volume] = row.split(',');
          return {
            Date: date,
            Open: parseFloat(open),
            High: parseFloat(high),
            Low: parseFloat(low),
            Close: parseFloat(close),
            Volume: parseInt(volume)
          };
        }).filter(row => !isNaN(row.Close));
        
        setCsvData(parsedData);
        setCustomFileName(file.name);
        setMode('custom');
      };
      reader.readAsText(file);
    }
  };

  // Initialisation de l'action sélectionnée
  useEffect(() => {
    const stocks = demoData[selectedMarket as keyof typeof demoData]?.stocks;
    if (stocks && stocks.length > 0) {
      setSelectedStock(stocks[0]);
    }
  }, [selectedMarket]);

  return (
    <div className="min-h-screen bg-[#F5F6F7]">
      {/* Header */}
      <section className="bg-[#1E2A38] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 font-poppins">
              Simulateur d'Investissement
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Analysez les performances historiques et simulez vos investissements
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Panneau de contrôle */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-lg p-6 sticky top-20">
                <h2 className="text-2xl font-bold mb-6 font-poppins text-[#1E2A38]">
                  Configuration
                </h2>

                {/* Mode Selection */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Mode de simulation
                  </label>
                  <div className="flex space-x-4">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        value="demo"
                        checked={mode === 'demo'}
                        onChange={(e) => setMode(e.target.value as 'demo' | 'custom')}
                        className="mr-2"
                      />
                      Données démo
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        value="custom"
                        checked={mode === 'custom'}
                        onChange={(e) => setMode(e.target.value as 'demo' | 'custom')}
                        className="mr-2"
                      />
                      CSV personnalisé
                    </label>
                  </div>
                </div>

                {mode === 'demo' && (
                  <>
                    {/* Sélection du marché */}
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Marché
                      </label>
                      <select
                        value={selectedMarket}
                        onChange={(e) => setSelectedMarket(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#E67E22]"
                      >
                        <option value="SP500">S&P 500</option>
                        <option value="Nasdaq">Nasdaq</option>
                        <option value="Euronext">Euronext</option>
                      </select>
                    </div>

                    {/* Sélection de l'action */}
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Action
                      </label>
                      <select
                        value={selectedStock}
                        onChange={(e) => setSelectedStock(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#E67E22]"
                      >
                        {demoData[selectedMarket as keyof typeof demoData]?.stocks.map((stock) => (
                          <option key={stock} value={stock}>
                            {stock}
                          </option>
                        ))}
                      </select>
                    </div>
                  </>
                )}

                {mode === 'custom' && (
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Fichier CSV (format Yahoo Finance)
                    </label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                      <input
                        type="file"
                        accept=".csv"
                        onChange={handleFileUpload}
                        className="hidden"
                        id="csv-upload"
                      />
                      <label
                        htmlFor="csv-upload"
                        className="cursor-pointer flex flex-col items-center space-y-2 text-gray-600 hover:text-[#E67E22]"
                      >
                        <Upload size={24} />
                        <span className="text-sm text-center">
                          {customFileName || 'Cliquez pour importer votre fichier CSV'}
                        </span>
                      </label>
                    </div>
                  </div>
                )}

                {/* Montant d'investissement */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Montant investi (€)
                  </label>
                  <input
                    type="number"
                    value={investmentAmount}
                    onChange={(e) => setInvestmentAmount(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#E67E22]"
                    min="100"
                    step="100"
                  />
                </div>

                {/* Année de début */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Année de début
                  </label>
                  <input
                    type="number"
                    value={startYear}
                    onChange={(e) => setStartYear(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#E67E22]"
                    min="2000"
                    max="2024"
                  />
                </div>

                {/* Résultats */}
                {performance && (
                  <div className="bg-[#F5F6F7] p-4 rounded-lg">
                    <h3 className="font-semibold text-[#1E2A38] mb-3 flex items-center">
                      <Calculator size={20} className="mr-2" />
                      Résultats
                    </h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Valeur finale:</span>
                        <span className="font-semibold text-[#E67E22]">
                          {performance.finalValue.toLocaleString('fr-FR', {
                            style: 'currency',
                            currency: 'EUR'
                          })}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Performance totale:</span>
                        <span className={`font-semibold ${performance.totalReturn >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {performance.totalReturn.toFixed(1)}%
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>CAGR (rendement annuel):</span>
                        <span className={`font-semibold ${performance.cagr >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {performance.cagr.toFixed(1)}%
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Graphique et métriques */}
            <div className="lg:col-span-2 space-y-8">
              
              {/* Métriques principales */}
              {performance && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-white p-6 rounded-lg shadow-lg text-center">
                    <div className="flex items-center justify-center mb-2">
                      <DollarSign className="text-[#E67E22]" size={24} />
                    </div>
                    <div className="text-2xl font-bold text-[#1E2A38]">
                      {(performance.finalValue - performance.initialValue).toLocaleString('fr-FR', {
                        style: 'currency',
                        currency: 'EUR'
                      })}
                    </div>
                    <div className="text-sm text-gray-600">Plus-value</div>
                  </div>

                  <div className="bg-white p-6 rounded-lg shadow-lg text-center">
                    <div className="flex items-center justify-center mb-2">
                      <TrendingUp className="text-green-600" size={24} />
                    </div>
                    <div className="text-2xl font-bold text-[#1E2A38]">
                      {performance.totalReturn.toFixed(1)}%
                    </div>
                    <div className="text-sm text-gray-600">Performance totale</div>
                  </div>

                  <div className="bg-white p-6 rounded-lg shadow-lg text-center">
                    <div className="flex items-center justify-center mb-2">
                      <BarChart3 className="text-blue-600" size={24} />
                    </div>
                    <div className="text-2xl font-bold text-[#1E2A38]">
                      {performance.cagr.toFixed(1)}%
                    </div>
                    <div className="text-sm text-gray-600">CAGR</div>
                  </div>
                </div>
              )}

              {/* Graphique */}
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="text-xl font-bold mb-4 font-poppins text-[#1E2A38]">
                  Évolution de l'investissement
                </h3>
                
                {calculatedData.length > 0 ? (
                  <div className="h-96">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={calculatedData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="year" />
                        <YAxis 
                          tickFormatter={(value) => `${(value / 1000).toFixed(0)}k€`}
                        />
                        <Tooltip 
                          formatter={(value: number) => [
                            value.toLocaleString('fr-FR', {
                              style: 'currency',
                              currency: 'EUR'
                            }), 
                            'Valeur'
                          ]}
                          labelFormatter={(label) => `Année ${label}`}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="value" 
                          stroke="#E67E22" 
                          strokeWidth={3}
                          dot={{ r: 4, fill: '#E67E22' }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <div className="h-96 flex items-center justify-center text-gray-500">
                    <div className="text-center">
                      <BarChart3 size={48} className="mx-auto mb-4 text-gray-300" />
                      <p>Sélectionnez une action ou importez des données pour voir le graphique</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Note explicative */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <h4 className="font-semibold text-yellow-800 mb-2">Note importante</h4>
                <p className="text-yellow-700 text-sm">
                  Les performances passées ne préjugent pas des performances futures. 
                  Ce simulateur est fourni à titre informatif et ne constitue pas un conseil en investissement. 
                  Consultez toujours un conseiller financier professionnel avant de prendre des décisions d'investissement.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Simulateur;
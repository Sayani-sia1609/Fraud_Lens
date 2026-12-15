
import { useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'

function App() {
  const [features, setFeatures] = useState('')
  const [predictions, setPredictions] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const parsedFeatures = features
    .trim()
    .split(/[\s,]+/)
    .filter(Boolean)

  const validCount = parsedFeatures.length

  const handlePredict = async () => {
    setError('')
    setPredictions(null)

    const values = parsedFeatures.map(Number)

    if (values.length !== 30 || values.some(v => !Number.isFinite(v))) {
      setError('Please enter exactly 30 valid numerical features.')
      return
    }

    setLoading(true)

    try {
      const response = await fetch(`${API_URL}/predict`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ features: values }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.detail || data.error || 'Prediction failed')
      }

      setPredictions(data.predictions)
    } catch (err) {
      setError(err.message || 'Unable to connect to the API.')
    } finally {
      setLoading(false)
    }
  }

  const clearForm = () => {
    setFeatures('')
    setPredictions(null)
    setError('')
  }

  const models = predictions
    ? Object.entries(predictions)
    : []

  const consensus = predictions
    ? new Set(Object.values(predictions)).size === 1
      ? Object.values(predictions)[0]
      : null
    : null

  return (
    <div className="min-h-screen flex bg-[#080d18]">

      {/* Sidebar */}
      <aside className="hidden md:flex w-64 flex-col border-r border-[#263449] p-6">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 rounded-xl bg-[#36d6bd] flex items-center justify-center text-xl font-bold text-[#07151a]">
            F
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-wide">FraudLens</h1>
            <p className="text-xs muted">Intelligent Detection</p>
          </div>
        </div>

        <p className="text-xs muted uppercase tracking-widest mb-4">
          Workspace
        </p>

        <div className="bg-[#1a293a] text-[#36d6bd] rounded-xl p-3 mb-3">
          ◈ &nbsp; Dashboard
        </div>

        <div className="text-[#9aabc0] p-3">
          ◉ &nbsp; Transaction Analysis
        </div>

        <div className="text-[#9aabc0] p-3">
          ▤ &nbsp; Model Insights
        </div>

        <div className="mt-auto panel p-4">
          <p className="text-sm font-semibold">System status</p>
          <p className="text-xs muted mt-2">
            Fraud detection workspace
          </p>
          <p className="text-xs accent mt-3">
            ● API integration enabled
          </p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 md:p-10 max-w-7xl mx-auto w-full">

        {/* Header */}
        <header className="flex flex-wrap justify-between items-center gap-4 mb-10">
          <div>
            <p className="muted text-sm mb-2">Workspace / Dashboard</p>
            <h2 className="text-3xl font-bold">Fraud Detection</h2>
            <p className="muted text-sm mt-2">
              Analyse transactions using machine learning.
            </p>
          </div>

          <div className="panel px-4 py-3 text-sm">
            <span className="accent">●</span> Prediction API
          </div>
        </header>

        {/* Overview Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">

          <div className="panel p-5">
            <p className="muted text-sm">ML Models</p>
            <h3 className="text-3xl font-bold mt-3">02</h3>
            <p className="text-xs accent mt-2">Logistic Regression + Decision Tree</p>
          </div>

          <div className="panel p-5">
            <p className="muted text-sm">Input Features</p>
            <h3 className="text-3xl font-bold mt-3">30</h3>
            <p className="text-xs muted mt-2">Required per transaction</p>
          </div>

          <div className="panel p-5">
            <p className="muted text-sm">Current Analysis</p>
            <h3 className="text-3xl font-bold mt-3">
              {predictions ? 'Complete' : 'Ready'}
            </h3>
            <p className="text-xs accent mt-2">
              {predictions ? 'Prediction received' : 'Awaiting transaction'}
            </p>
          </div>

        </section>

        {/* Transaction Input */}
        <section className="panel p-6 md:p-8 mb-8">

          <div className="mb-6">
            <h3 className="text-xl font-bold">Transaction Analysis</h3>
            <p className="muted text-sm mt-2">
              Enter the 30 numerical features of a transaction.
            </p>
          </div>

          <label className="text-sm font-medium block mb-3">
            Transaction feature vector
          </label>

          <textarea
            value={features}
            onChange={(e) => {
              setFeatures(e.target.value)
              setPredictions(null)
              setError('')
            }}
            placeholder="Enter 30 numerical values separated by commas or spaces..."
            rows={6}
            className="w-full bg-[#080d18] border border-[#263449] rounded-xl p-4 text-sm text-white resize-y"
          />

          <div className="flex flex-wrap justify-between gap-3 mt-3">
            <p className="text-xs muted">
              {validCount}/30 features entered
            </p>
            <p className={`text-xs ${validCount === 30 ? 'accent' : 'muted'}`}>
              {validCount === 30 ? '✓ Feature count complete' : 'Awaiting 30 features'}
            </p>
          </div>

          {error && (
            <div className="mt-4 bg-red-500/10 border border-red-500/30 text-red-300 p-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          <div className="flex flex-wrap gap-3 mt-6">
            <button
              onClick={handlePredict}
              disabled={loading || validCount !== 30}
              className="primary-button rounded-xl px-6 py-3 font-semibold text-sm"
            >
              {loading ? 'Analysing...' : 'Analyse Transaction →'}
            </button>

            <button
              onClick={clearForm}
              className="border border-[#34445a] text-white rounded-xl px-6 py-3 text-sm hover:bg-[#1a293a]"
            >
              Clear
            </button>
          </div>

        </section>

        {/* Prediction Results */}
        {predictions && (
          <section className="panel p-6 md:p-8">

            <div className="flex flex-wrap justify-between gap-3 mb-6">
              <div>
                <h3 className="text-xl font-bold">Prediction Results</h3>
                <p className="muted text-sm mt-2">
                  Results returned by the connected ML models.
                </p>
              </div>

              {consensus === null ? (
                <span className="text-amber-300 text-sm bg-amber-400/10 px-3 py-2 rounded-lg">
                  Models disagree
                </span>
              ) : (
                <span className={`text-sm px-3 py-2 rounded-lg ${
                  consensus === 1
                    ? 'text-red-300 bg-red-500/10'
                    : 'text-emerald-300 bg-emerald-500/10'
                }`}>
                  {consensus === 1 ? 'Fraud detected' : 'No fraud detected'}
                </span>
              )}
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {models.map(([name, result]) => (
                <div key={name} className="bg-[#080d18] border border-[#263449] rounded-xl p-5">
                  <p className="muted text-sm">{name}</p>

                  <h4 className={`text-2xl font-bold mt-4 ${
                    result === 1 ? 'text-red-400' : 'text-emerald-400'
                  }`}>
                    {result === 1 ? 'Fraud' : 'Legitimate'}
                  </h4>

                  <p className="text-sm muted mt-2">
                    Class prediction: {result}
                  </p>
                </div>
              ))}
            </div>

            <p className="text-xs muted mt-6">
              These are model classifications, not calibrated fraud probabilities.
            </p>

          </section>
        )}

        <footer className="text-center text-xs muted mt-12 pb-5">
          FraudLens · Machine Learning Powered Transaction Analysis
        </footer>

      </main>
    </div>
  )
}

export default App

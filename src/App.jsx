import React, { useState, useEffect } from 'react'
import Header from './Components/Header'
import DetailForm from './Components/DetailForm'
import SummaryTable from './Components/SummaryTable'
import useLocalStorage from './hooks/useLocalStorage'

export default function App() {
  const [theme, setTheme] = useLocalStorage('savedTheme', 'standard')
  const [entries, setEntries] = useLocalStorage('entries', [])

  useEffect(() => {
    document.body.className = theme
    // add / remove darker title class from header via CSS class
    // inputs & buttons will be styled via class name added in components
  }, [theme])

  function addEntry(entry) {
    setEntries(prev => [...prev, entry])
  }

  function updateEntry(oldFullName, updatedEntry) {
    setEntries(prev => prev.map(e => e.fullname === oldFullName ? updatedEntry : e))
  }

  function deleteEntry(fullname) {
    setEntries(prev => prev.filter(e => e.fullname !== fullname))
  }

  return (
    <div>
      <Header theme={theme} setTheme={setTheme} />
      <DetailForm theme={theme} onSave={addEntry} />
      <SummaryTable 
        theme={theme} 
        entries={entries} 
        onDelete={deleteEntry} 
        onUpdate={updateEntry} 
      />
      <footer className="version">
        <TimeNow />
      </footer>
    </div>
  )
}

function TimeNow(){
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(()=> setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])
  const s = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')} `
          +`${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}:${String(now.getSeconds()).padStart(2,'0')}`
  return <div id="datetime">{s}</div>
}

import React from 'react'

export default function Header({ theme, setTheme }){
  const pick = (t) => setTheme(t)
  return (
    <div id="header">
      <div className="flexrow-container">
        <div className="standard-theme theme-selector" onClick={()=>pick('standard')}></div>
        <div className="light-theme theme-selector" onClick={()=>pick('light')}></div>
        <div className="darker-theme theme-selector" onClick={()=>pick('darker')}></div>
      </div>
      <h6 id="title" className={theme === 'darker' ? 'darker-title' : ''}>Form with react...</h6>
      <div id="border"></div>
    </div>
  )
}

import React from 'react';
export default function Header({onHome}){return <header className="topbar"><button className="brand" onClick={onHome} aria-label="Ana sayfa">B<span>♥</span>F</button><span>YENİ YIL · 2026</span><span className="lights">✦　·　✦</span></header>}

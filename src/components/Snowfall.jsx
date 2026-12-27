import React from 'react';
export default function Snowfall(){return <div className="snow" aria-hidden="true">{Array.from({length:24},(_,i)=><i key={i} style={{left:`${(i*47)%100}%`,animationDelay:`-${(i%9)*1.4}s`,animationDuration:`${8+(i%7)}s`,opacity:.2+(i%5)*.12}}/>)}</div>}

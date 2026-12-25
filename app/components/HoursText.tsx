import React from 'react'

// Lets hours wrap between day groups, or between words in a long note, but never inside "9am-6pm".
export default function HoursText({ lines }: { lines: string[] }) {
  return <>{lines.map((line, i) => <React.Fragment key={i}>
    {i > 0 && ' · '}
    {(line.length <= 28 ? [line] : line.split(' ')).map((part, j) => <React.Fragment key={j}>{j > 0 && ' '}<span className={part.length <= 28 ? 'whitespace-nowrap' : 'break-words'}>{part}</span></React.Fragment>)}
  </React.Fragment>)}</>
}

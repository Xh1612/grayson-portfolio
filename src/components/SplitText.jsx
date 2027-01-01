import { Fragment } from 'react'

// Tách chuỗi thành từng chữ cái để làm hiệu ứng trồi lên và cuộn khi di chuột
export default function SplitText({ text }) {
  let n = 0
  return text.split(' ').map((word, w) => (
    <Fragment key={w}>
      {w > 0 && ' '}
      <span className="wd" aria-hidden="true">
        {[...word].map((c, k) => <span className="ch" key={k} style={{ '--i': n++ }}>{c}</span>)}
      </span>
    </Fragment>
  ))
}

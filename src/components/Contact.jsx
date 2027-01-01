import { ME } from '../data/me'

const LINKS = [['Email', 'mailto:' + ME.email], ['GitHub', ME.github], ['LinkedIn', ME.linkedin], ['Facebook', ME.facebook], ['Zalo', ME.zalo]]

// detail = true: bản đặt ở cuối trang chi tiết dự án
export default function Contact({ detail = false }) {
  return (
    <section id={detail ? undefined : 'contact'} className={detail ? 'pj-contact' : undefined}>
      <p className="q cq">GRANT CONTACT ON grayson_hex TO you;</p>
      <a className="emme" href={'mailto:' + ME.email}><span>Email me</span><i aria-hidden="true">→</i></a>
      <div className="cfoot">
        <ul className="links">
          {LINKS.map(([label, href]) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener">
                <b>{label}</b><span>{href.replace('mailto:', '').split('/').pop()}</span>
              </a>
            </li>
          ))}
        </ul>
        <footer>
          <p>Built with React and Vite. Set in Anybody and Instrument Sans. Structure inspired by Muhammad Naufal Kateni’s portfolio.</p>
          <p className="q">© 2026 Grayson Hex</p>
        </footer>
      </div>
    </section>
  )
}

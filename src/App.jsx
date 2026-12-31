export default function App() {
    return (
        <>
        <div id="pg">
            {/* các phần của trang chính đặt ở đây */}
        </div>
          <div id="sh" aria-hidden="true">{[0, 1, 2, 3, 4, 5].map(i => <i key={i} />)}</div>
        </>
    )
}
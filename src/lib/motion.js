export const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
export const EASE = 'cubic-bezier(.75,0,.2,1)'
export const SOFT = 'cubic-bezier(.2,.8,.2,1)'

//Rèm màu quét qua màn hình, mid() chạy đúng lúc rèm đang che
export function wipe(color,mid) {
    if (reduced) return mid() 
    document.querySelectorAll('#sh i').forEach((bar,i) => {
        bar.style.background = color
        bar.animate(
            [
                { transform: 'translateY(101%)'},
                { transform: 'none', offset: .35},
                { transform: 'none', offset: .65}, 
                { transform: 'translateY(-101%)'}
            ],
            { duration: 1100, delay: i * 45, easing: EASE},
        )
    })
    setTimeout(mid, 620)
    
}
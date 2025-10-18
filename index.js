btn = document.getElementById('btn')
r = 0

btn.addEventListener('click', () => {
    r += Math.random() * 15 + 5
    document.body.style.transform = `rotate(${r}deg) scale(${0.95 + Math.random() * 0.1})`
    
    rr = 150 + Math.random() * 105
    gg = 150 + Math.random() * 105
    bb = 150 + Math.random() * 105
    document.body.style.backgroundColor = `rgb(${rr},${gg},${bb})`
    document.body.style.color = `rgb(${255-rr},${255-gg},${255-bb})`
    
    btn.style.transform = `rotate(${Math.random()*30-15}deg) scale(${0.9+Math.random()*0.15})`
    btn.style.borderRadius = `${20+Math.random()*20}%`
})

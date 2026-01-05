let tickAudio = document.getElementById('tickSound')
let isAudioReady = false

tickAudio.oncanplaythrough = function () { isAudioReady = true; }

function updateAllClocks() {
    let date = new Date()
    let s = date.getSeconds()
    let m = date.getMinutes()
    let h = date.getHours()

    let sDeg = (s / 60) * 360
    let mDeg = (m / 60) * 360 + (s / 60) * 6
    let hDeg = (h % 12 / 12) * 360 + (m / 60) * 30

    document.getElementById('sec-hand').style.transform = 'translateX(-50%) rotate(' + sDeg + 'deg)'
    document.getElementById('min-hand').style.transform = 'translateX(-50%) rotate(' + mDeg + 'deg)'
    document.getElementById('hour-hand').style.transform = 'translateX(-50%) rotate(' + hDeg + 'deg)'

    let displayS = s < 10 ? '0' + s : s
    let displayM = m < 10 ? '0' + m : m
    let displayH = h < 10 ? '0' + h : h

    document.getElementById('digital-time').innerText = displayH + ":" + displayM + ":" + displayS
    document.getElementById('digital-date').innerText = date.toDateString()

    if (isAudioReady) {
        tickAudio.currentTime = 0
        tickAudio.volume = 0.15
        tickAudio.play().catch(function () { })
    }
}

setInterval(updateAllClocks, 1000)
updateAllClocks()

// Stopwatch Core Logic
let swInterval
let elapsedMS = 0
let isSWRunning = false

function startSW() {
    if (!isSWRunning) {
        isSWRunning = true
        swInterval = setInterval(function () {
            elapsedMS += 10
            renderStopwatch()
        }, 10)
    }
}

function stopSW() {
    clearInterval(swInterval)
    isSWRunning = false
}

function resetSW() {
    stopSW()
    elapsedMS = 0
    renderStopwatch()
}

function renderStopwatch() {
    let hours = Math.floor(elapsedMS / 3600000)
    let minutes = Math.floor((elapsedMS % 3600000) / 60000)
    let seconds = Math.floor((elapsedMS % 60000) / 1000)
    let ms = Math.floor((elapsedMS % 1000) / 10)

    let h = hours < 10 ? '0' + hours : hours
    let m = minutes < 10 ? '0' + minutes : minutes
    let s = seconds < 10 ? '0' + seconds : seconds
    let msStr = ms < 10 ? '0' + ms : ms

    document.getElementById('stopwatch-display').innerHTML =
        h + ":" + m + ":" + s + "<small style='font-size:0.6em; color:#2ecc71;'>." + msStr + "</small>"
}
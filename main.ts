input.onButtonPressed(Button.A, function () {
    basic.showString("" + (steps))
    if (steps > 10000) {
        basic.showString("you have completed your daily goal")
    }
})
input.onButtonPressed(Button.B, function () {
    basic.showString("" + (steps * 40))
})
input.onGesture(Gesture.Shake, function () {
    steps += 1
})
let steps = 0
steps = 0
music.play(music.stringPlayable("E F D E F D E F ", 120), music.PlaybackMode.UntilDone)

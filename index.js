//elements

let play = document.querySelector("#play");
let reset = document.querySelector("#reset");

let ini_sec = 0;
let ini_min = 0;
let ini_hrs = 0;

let sec = 0;
let min = 0;
let hours = 0;


let timer_interval = null;
let timer_status = "stopped";

function ghadi() {
	sec++;
	if (sec / 60 === 1) {
        sec = 0;
		min++;
		if (min / 60 === 1) {
            min = 0;
			hours++;
		}
	}

	if (sec < 10) {
		ini_sec = "0" + sec.toString();
	} else {
		ini_sec = sec;
	}
	if (min < 10) {
		ini_min = "0" + min.toString();
	} else {
		ini_min = min;
	}
	if (hours < 10) {
		ini_hrs = "0" + hours.toString();
	} else {
		ini_hrs = hours;
	}

	let timer = (document.querySelector("#timer").innerText =
		ini_hrs + ":" + ini_min + ":" + ini_sec);
}

// window.setInterval(ghadi, 1000);

function handleClick(){
    if(timer_status === "stopped")
    {
        timer_interval = window.setInterval(ghadi, 1000)
        play.innerText = 'Pause'
        timer_status = "started";
    }
    else
    {   
        window.clearInterval(timer_interval)
        play.innerText = 'Play'
        timer_status = "stopped"
    }
}

play.addEventListener('click', handleClick)

function handleReset(){
    timer_status = "stopped;"
    window.clearInterval(timer_interval)
    play.innerText = 'Play'
    let timer = document.querySelector("#timer").innerText = "00:00:00"

}

reset.addEventListener('click', handleReset)

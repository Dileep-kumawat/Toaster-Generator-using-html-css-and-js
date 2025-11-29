let middle = document.querySelector("#middle");

let notifications = 0;

function toasterCreater(criteria) {
    return function (msg) {
        let div = document.createElement("div");
        div.classList.add("noti");
        div.textContent = msg;
        if (criteria.positionY === "top") {
            if (criteria.positionX === "right") {
                document.querySelector("#tr").appendChild(div);
            } else {
                document.querySelector("#tl").appendChild(div);
            }
        } else {
            if (criteria.positionX === "right") {
                document.querySelector("#br").appendChild(div);
            } else {
                document.querySelector("#bl").appendChild(div);
            }
        }
        setTimeout(() => div.remove(), criteria.duration * 1000);
        notifications++;
    }
}

let trToaster = toasterCreater({
    positionX: "right",
    positionY: "top",
    duration: 3
});

let tlToaster = toasterCreater({
    positionX: "left",
    positionY: "top",
    duration: 3
});

let brToaster = toasterCreater({
    positionX: "right",
    positionY: "bottom",
    duration: 3
});

let blToaster = toasterCreater({
    positionX: "left",
    positionY: "bottom",
    duration: 3
});

middle.addEventListener("click", (e) => {
    if (e.target.matches("#top-right")) {
        trToaster(`${notifications}th notification`);
    } else if (e.target.matches("#top-left")) {
        tlToaster(`${notifications}th notification`);
    } else if (e.target.matches("#bottom-right")) {
        brToaster(`${notifications}th notification`);
    } else if (e.target.matches("#bottom-left")) {
        blToaster(`${notifications}th notification`);
    }
});
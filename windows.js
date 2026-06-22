let headerSuffix = "-window-header";

function createWindow() {
    

}

function setUpWindows() {
    
    let windows = document.querySelectorAll(".window");
    console.log("setting up windows: "+windows.length);
    windows.forEach((window,i) => {
        console.log("setting up window: "+window.id);
        if (!document.getElementById(window.id + headerSuffix)) {
            createHeader(window);
        }
        
        enableDragElement(window);
    });
}



function enableDragElement(element) {
    let initX = 0;
    let initY = 0;
    let currX = 0;
    let currY = 0;

    let headerElement = document.getElementById(element.id + headerSuffix);
    if (headerElement) {
        headerElement.onmousedown = startDragging;
    } else {
        element.onmousedown = startDragging;
    }   

    function startDragging(e) {
        e = e || window.event;
        e.preventDefault();

        initX = e.clientX;
        initY = e.clientY;

        document.onmouseup = stopDragging;
        document.onmousemove = dragElement;
    }

    function dragElement(e) {
        e = e || window.event;
        e.preventDefault();

        currX = initX - e.clientX;
        currY = initY - e.clientY;
        initX = e.clientX;
        initY = e.clientY;
        
        element.style.top = (element.offsetTop - currY) + "px";
        element.style.left = (element.offsetLeft - currX) + "px";
    }

    function stopDragging() {
        document.onmouseup = null;
        document.onmousemove = null;
    }
}


function createHeader(element) {
    console.log("creating new header for "+element.id);
    const newHeader = document.createElement("div");

    newHeader.id = element.id + headerSuffix;
    newHeader.className = "window-header";

    element.prepend(newHeader);
}

setUpWindows();
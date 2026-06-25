const headerSuffix = "-header";

export class App {
    constructor(name,icon) {
        this.name = name;
        this.icon = icon;
        this.window = null;
    }

    open() {
        this.window = this.createWindow(this.name,this.icon);
        //startup the script for the app
    }

    close() {
        //close script for the app
        
    }

    createWindow(name, icon) {
        let newWindow = document.createElement("div");
        newWindow.className = "window";
        newWindow.id = name+"-window";
        newWindow.innerHTML = "<h1>hi</h1><p>super cool thing</p>";

        this.createHeader(newWindow,name,icon);
        this.enableDragElement(newWindow);

        document.body.append(newWindow);
        return newWindow

    }

    enableDragElement(element) {
        let initX = 0;
        let initY = 0;
        let currX = 0;
        let currY = 0;

        let headerElement = element.querySelector("." + "window-header");
        if (headerElement) {
            console.log("header found");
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


    createHeader(element, name, icon) {
        console.log("creating new header for "+element.id);
        const newHeader = document.createElement("div");

        newHeader.id = element.id + headerSuffix;
        newHeader.className = "window-header";
        

        element.prepend(newHeader);
    }
}

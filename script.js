function getSelectedColor(){
    let colors = document.getElementsByName("color");
    for (let i = 0; i < colors.length; i++){
        if(colors[i].checked){
            return colors[i].value;
        }
    }   
}

function paintBox(box){
    let color = getSelectedColor();
    if(color){
        box.style.backgroundColor = color;
    }
    else{
        alert("Please select a color")
    }
}
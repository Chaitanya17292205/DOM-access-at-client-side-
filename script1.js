function updateHeading() {
    document.getElementById("title").innerHTML = 
        "Heading Updated Successfully using innerHTML!";
}

function modifyStyles() {
    let paragraphs = document.getElementsByTagName("p");
    for (let i = 0; i < paragraphs.length; i++) {
        paragraphs[i].style.color = "blue";
    }
    let infoText = document.getElementsByClassName("info");
    infoText[0].style.fontWeight = "bold";
    let box = document.getElementById("box");
    box.style.background = "orange";
    box.style.position = "relative";
    box.style.left = "40px";
}

function switchImage() {
    document.getElementById("myImage").src = 
        "https://via.placeholder.com/200/ff5733";
}

function addInformation() {
    let newText = document.createTextNode(" This demonstrates dynamic node creation.");
    document.getElementById("title").appendChild(newText);
}

function removeBox() {
    let box = document.getElementById("box");
    box.parentNode.removeChild(box);
}

$("#jqButton").click(function () {
    $(this).text("jQuery Effect Applied!");
});

$("#jqButton").css("background-image", 
    "url('https://via.placeholder.com/150')");

$("#getData").click(function () {
    let name = $("#username").val();
    alert("Entered Name: " + name);
});

$("#jqButton").attr("title", "This button uses jQuery functions");

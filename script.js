
// STUDYBUDDY

function addStudyPost(){

    let text =
    document.getElementById("studyPost").value;

    if(text==""){
        alert("Enter something");
        return;
    }

    let div = document.createElement("div");

    div.className = "post";

    div.innerHTML = `
        <h3>Student</h3>

        <p>${text}</p>

        <button onclick="likePost(this)">
            Like
        </button>

        <span>0</span>

        <br><br>

        <input type="text"
        placeholder="Add comment">

        <button onclick="commentPost(this)">
            Comment
        </button>

        <div></div>
    `;

    document.getElementById("studyFeed")
    .prepend(div);

    document.getElementById("studyPost").value="";
}

function likePost(button){

    let span = button.nextElementSibling;

    span.innerHTML =
    parseInt(span.innerHTML)+1;
}

function commentPost(button){

    let input =
    button.previousElementSibling;

    let comment = input.value;

    if(comment==""){
        return;
    }

    let p = document.createElement("p");

    p.innerHTML = "💬 " + comment;

    button.nextElementSibling.appendChild(p);

    input.value="";
}

// EVENTBUZZ

function register(button){

    alert("Registered Successfully");

    let span =
    button.nextElementSibling
    .querySelector("span");

    span.innerHTML =
    parseInt(span.innerHTML)+1;
}

// SKILLSHARE

function shareSkill(){

    let title =
    document.getElementById("skillTitle").value;

    let desc =
    document.getElementById("skillDesc").value;

    if(title=="" || desc==""){
        alert("Fill all fields");
        return;
    }

    let div = document.createElement("div");

    div.className = "post";

    div.innerHTML = `
        <h2>${title}</h2>

        <p>${desc}</p>

        <button onclick="likeSkill(this)">
            Like
        </button>

        <span>0</span>

        <button onclick="deleteSkill(this)">
            Delete
        </button>
    `;

    document.getElementById("skillsFeed")
    .prepend(div);

    document.getElementById("skillTitle").value="";

    document.getElementById("skillDesc").value="";
}

function likeSkill(button){

    let span = button.nextElementSibling;

    span.innerHTML =
    parseInt(span.innerHTML)+1;
}

function deleteSkill(button){

    button.parentElement.remove();
}
const addNoteBtn = document.getElementById("addNote");

const body = document.querySelector("body");


const NewNote = {
    container: document.createElement("div"),
    deleteBtn: document.createElement("button"),
    newNote: document.createElement("textarea")
}


class Note {
    constructor(){}
    container =  document.createElement("div");
    deleteBtn = document.createElement("button");
    newNote = document.createElement("textarea");
    appendNote() {
        //return the parent container??
        console.log("i am trying to append")
        this.newNote.classList.add("note");
        this.newNote.placeholder = "Start writing.."
        this.deleteBtn.innerText = "Delete Note";
        this.container.classList.add("container");
        this.container.appendChild(this.newNote);
        this.container.appendChild(this.deleteBtn);
        return this.container;
    }
}

var addNote = () => {
    const noteObj = new Note;
    const newNote = noteObj.appendNote();//New node contains div element
    noteObj.deleteBtn.addEventListener("click", deleteNote, {once: true});
    body.appendChild(newNote);
    // newNote.classList.add("note");
    // newNote.placeholder = "Start witing.."
    // body.append(newNote);

};

var deleteNote = (e) => {   
    var parent = e.target.parentElement;
    parent.remove();
    return;
}


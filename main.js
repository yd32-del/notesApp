const addNoteBtn = document.getElementById("addNote");

const main = document.getElementById("main");

window.onload = () => {
    var i = 0;
    if(localStorage.getItem("userData0") !== null){
        console.log("I am entering");
        displayData();
    }
   
}
class Note {
    constructor(){}
    container =  document.createElement("div");
    deleteBtn = document.createElement("button");
    newNote = document.createElement("textarea");
    appendNote() {
        //return the parent container??
        console.log("i am trying to append");
        this.newNote.classList.add("note");
        this.newNote.placeholder = "Start writing..";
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
    main.appendChild(newNote);
    // newNote.classList.add("note");
    // newNote.placeholder = "Start witing.."
    // body.append(newNote);
    return newNote;

};

var deleteNote = (e) => {   
    var parent = e.target.parentElement;
    parent.remove();
    return;
}

var manualSaveData = () => {
    // const data = note.value; //gets th text of the note
    var val = main.querySelectorAll("textarea.note");
    console.log("is.  ", val);
    
    val.forEach((item, index) => {
        const data = item.value;
        console.log("What teh index ", index)
        localStorage.setItem("userData" + `${index}` , data);
        // savedData = localStorage.getItem("userData");
        // val = savedData;
        // console.log(data);
    })
    // console.log("flip", localStorage.getItem("what"));

}

var displayData = () => {
    var i = 0;
    while(i >= 0){
        savedData = localStorage.getItem("userData" + `${i}`);
        console.log(savedData);
        if(savedData != null){
            // main.appendChild(savedData);
            // var note = addNote();
            const noteObj = new Note;
            const container = noteObj.appendNote();
            console.log(container);
            newNote = container.querySelector("textarea.note");
            newNote.value = savedData;
            main.appendChild(container);

            console.log(i);
        } else if(savedData == null && i > 0){
            i = -67;
        } 
        i++;
    }
}
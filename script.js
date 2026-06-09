async function saveNote() {

    const note = document.getElementById("noteInput").value;

    if(note.trim() === "") {
        alert("Enter a note");
        return;
    }

    await fetch("/add_note", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            note: note
        })
    });

    document.getElementById("noteInput").value = "";

    loadNotes();
}

async function loadNotes() {

    const response = await fetch("/get_notes");
    const notes = await response.json();

    const container = document.getElementById("notesContainer");

    container.innerHTML = "";

    notes.forEach(note => {

        container.innerHTML += `
            <div class="note">
                ${note.content}
            </div>
        `;
    });
}

loadNotes();
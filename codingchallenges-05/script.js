const titleInput = document.getElementById("title");
const descInput = document.getElementById("description");
const saveBtn = document.getElementById("saveBtn");
const notesContainer = document.getElementById("notesContainer");

let notes = JSON.parse(localStorage.getItem("notes")) || [];
let editIndex = null;

// Render Notes
function renderNotes() {
    notesContainer.innerHTML = "";

    notes.forEach((note, index) => {
        const noteDiv = document.createElement("div");
        noteDiv.classList.add("note");

        noteDiv.innerHTML = `
            <h3>${note.title}</h3>
            <p>${note.description}</p>
            <div class="note-buttons">
                <button class="edit-btn" onclick="editNote(${index})">Edit</button>
                <button class="delete-btn" onclick="deleteNote(${index})">Delete</button>
            </div>
        `;

        notesContainer.appendChild(noteDiv);
    });

    localStorage.setItem("notes", JSON.stringify(notes));
}

// Add / Update Note
saveBtn.addEventListener("click", () => {
    const title = titleInput.value.trim();
    const description = descInput.value.trim();

    if (!title || !description) {
        alert("Please fill all fields!");
        return;
    }

    if (editIndex === null) {
        // Create
        notes.push({ title, description });
    } else {
        // Update
        notes[editIndex] = { title, description };
        editIndex = null;
        saveBtn.textContent = "Add Note";
    }

    titleInput.value = "";
    descInput.value = "";

    renderNotes();
});

// Edit Note
function editNote(index) {
    titleInput.value = notes[index].title;
    descInput.value = notes[index].description;
    editIndex = index;
    saveBtn.textContent = "Update Note";
}

// Delete Note
function deleteNote(index) {
    if (confirm("Are you sure to delete this note?")) {
        notes.splice(index, 1);
        renderNotes();
    }
}

// Initial Render
renderNotes();
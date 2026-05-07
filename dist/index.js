"use strict";
// USER CLASS WITH GETTERS AND SETTERS
Object.defineProperty(exports, "__esModule", { value: true });
class User {
    id;
    name;
    email;
    password;
    phone;
    _age;
    constructor(id, name, email, password, phone, _age) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
        this.phone = phone;
        this._age = _age;
        this.age = _age;
    }
    get age() {
        return this._age;
    }
    set age(value) {
        if (value >= 18 && value <= 60) {
            this._age = value;
        }
        else {
            throw new Error("Age must be between 18 and 60");
        }
    }
    displayInfo() {
        console.log(`age : ${this.age}, email : ${this.email}, name : ${this.name}, password : ${this.password}, phone : ${this.phone}, id : ${this.id}`);
    }
}
// const user1 = new User(1, "John Doe", "john.doe@example.com", "password123", "123-456-7890",25);
// user1.displayInfo();
// ADMIN CLASS EXTENDING USER CLASS 
class Admin extends User {
    constructor(id, name, email, password, phone, age) {
        super(id, name, email, password, phone, age);
    }
    manageNotes() {
        console.log("Admin is managing notes...");
    }
}
// CLASS NOTE 
class Note {
    id;
    title;
    content;
    idUser;
    constructor(id, title, content, idUser // association with User class
    ) {
        this.id = id;
        this.title = title;
        this.content = content;
        this.idUser = idUser;
    }
    perview() {
        return this.content.length > 50 ? this.content.substring(0, 50) + "..." : this.content;
    }
}
// ======================== 4. Composition - NoteBook and Notes ========================
class NoteBook {
    notes = [];
    addNote(note) {
        this.notes.push(note);
        console.log(`Note added: ${note.title}`);
    }
    removeNote(noteId) {
        const noteIndex = this.notes.findIndex(n => n.id === noteId);
        if (noteIndex !== -1) {
            this.notes.splice(noteIndex, 1);
            console.log(`Note with id ${noteId} removed`);
        }
        else {
            console.log(`Note with id ${noteId} not found`);
        }
    }
    getAllNotes() {
        return [...this.notes]; // Return a copy to maintain encapsulation
    }
    getNotesCount() {
        return this.notes.length;
    }
}
// ======================== 5. Aggregation - User and Notebook ========================
class UserWithNotebooks extends User {
    notebooks = [];
    constructor(id, name, email, password, phone, age) {
        super(id, name, email, password, phone, age);
    }
    addNotebook(notebook) {
        this.notebooks.push(notebook);
        console.log(`Notebook added to user ${this.name}`);
    }
    removeNotebook(notebookIndex) {
        if (notebookIndex >= 0 && notebookIndex < this.notebooks.length) {
            this.notebooks.splice(notebookIndex, 1);
            console.log(`Notebook removed from user ${this.name}`);
        }
    }
    getNotebooks() {
        return [...this.notebooks];
    }
    getNotebooksCount() {
        return this.notebooks.length;
    }
}
// ======================== 5. Aggregation - User and Notebook ========================
class UserWithNotebooks extends User {
    notebooks = [];
    constructor(id, name, email, password, phone, age) {
        super(id, name, email, password, phone, age);
    }
    addNotebook(notebook) {
        this.notebooks.push(notebook);
        console.log(`Notebook added to user ${this.name}`);
    }
    removeNotebook(notebookIndex) {
        if (notebookIndex >= 0 && notebookIndex < this.notebooks.length) {
            this.notebooks.splice(notebookIndex, 1);
            console.log(`Notebook removed from user ${this.name}`);
        }
    }
    getNotebooks() {
        return [...this.notebooks];
    }
    getNotebooksCount() {
        return this.notebooks.length;
    }
}
// ======================== 7. Generics - Data Storage ========================
class Storage {
    items = [];
    addItem(item) {
        this.items.push(item);
        console.log(`Item added: ${item}`);
    }
    removeItem(item) {
        const index = this.items.indexOf(item);
        if (index !== -1) {
            this.items.splice(index, 1);
            console.log(`Item removed: ${item}`);
        }
        else {
            console.log("Item not found");
        }
    }
    getAllItems() {
        return [...this.items];
    }
    getCount() {
        return this.items.length;
    }
}
// UML DIAGRAM  
// ┌─────────────┐         ┌─────────────┐
// │    User     │◄────────│    Admin    │
// ├─────────────┤         ├─────────────┤
// │ - _id       │         │ (extends)   │
// │ - _name     │         └─────────────┘
// │ - _email    │
// │ - _password │         ┌─────────────────┐
// │ - _phone    │         │UserWithNotebooks│
// │ - _age      │         ├─────────────────┤
// ├─────────────┤         │ - notebooks[]   │
// │ + display() │         └─────────────────┘
// └─────────────┘                  │
//         ▲                        │ Aggregation
//         │ Association            ▼
//         │                 ┌─────────────┐         Composition
// ┌─────────────┐           │  NoteBook   │────────────────┐
// │    Note     │           ├─────────────┤                │
// ├─────────────┤           │ - notes[]   │                ▼
// │ - id        │           ├─────────────┤          ┌─────────┐
// │ - title     │           │ + addNote() │          │  Note   │
// │ - content   │           │ + removeNote│          └─────────┘
// │ - author    │           └─────────────┘
// └─────────────┘
// ┌─────────────┐
// │ Storage<T>  │
// ├─────────────┤
// │ - items[]   │
// ├─────────────┤
// │ + addItem() │
// │ + removeItem│
// │ + getAll()  │
// └─────────────┘

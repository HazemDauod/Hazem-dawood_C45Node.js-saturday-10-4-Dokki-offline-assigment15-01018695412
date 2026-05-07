// USER CLASS WITH GETTERS AND SETTERS

class User {
    
    constructor(
        private id: number,
        private name: string,
        private email: string,
        private password: string,
        private phone: string,
        private _age: number
    ) {
            this.age =_age
    }

   public get age(): number {
        return this._age;
    }

    
    public set age(value: number) {
        if (value >= 18 && value <= 60) {
        this._age = value;
        }
        else {
            throw new Error("Age must be between 18 and 60");
        }
    }

        displayInfo(): void {
            console.log(`age : ${this.age}, email : ${this.email}, name : ${this.name}, password : ${this.password}, phone : ${this.phone}, id : ${this.id}`);
        }
}

// const user1 = new User(1, "John Doe", "john.doe@example.com", "password123", "123-456-7890",25);
// user1.displayInfo();



// ADMIN CLASS EXTENDING USER CLASS 
class Admin extends User{

    constructor (
        id: number,
        name: string,
        email: string,
        password: string,
        phone: string,
        age: number){
        super(id , name , email , password , phone , age )
    }

    manageNotes():void {
        console.log("Admin is managing notes...");
    }
}




// CLASS NOTE 
class Note {
    constructor (
        public id :number , public title :string , public content :string , public idUser:User // association with User class
    ){


    }

    perview():string {
        return this.content.length >50 ? this.content.substring(0,50) + "..." : this.content   
    }
} 




// ======================== 4. Composition - NoteBook and Notes ========================
class NoteBook {
    private notes: Note[] = [];

    addNote(note: Note): void {
        this.notes.push(note);
        console.log(`Note added: ${note.title}`);
    }

    removeNote(noteId: number): void {
        const noteIndex = this.notes.findIndex(n => n.id === noteId);
        if (noteIndex !== -1) {
            this.notes.splice(noteIndex, 1);
            console.log(`Note with id ${noteId} removed`);
        } else {
            console.log(`Note with id ${noteId} not found`);
        }
    }

    getAllNotes(): Note[] {
        return [...this.notes]; // Return a copy to maintain encapsulation
    }

    getNotesCount(): number {
        return this.notes.length;
    }
}






// ======================== 5. Aggregation - User and Notebook ========================
class UserWithNotebooks extends User {
    private notebooks: NoteBook[] = [];

    constructor(
        id: number,
        name: string,
        email: string,
        password: string,
        phone: string,
        age: number
    ) {
        super(id, name, email, password, phone, age);
    }

    addNotebook(notebook: NoteBook): void {
        this.notebooks.push(notebook);
        console.log(`Notebook added to user ${this.name}`);
    }

    removeNotebook(notebookIndex: number): void {
        if (notebookIndex >= 0 && notebookIndex < this.notebooks.length) {
            this.notebooks.splice(notebookIndex, 1);
            console.log(`Notebook removed from user ${this.name}`);
        }
    }

    getNotebooks(): NoteBook[] {
        return [...this.notebooks];
    }

    getNotebooksCount(): number {
        return this.notebooks.length;
    }
}



// ======================== 5. Aggregation - User and Notebook ========================
class UserWithNotebooks extends User {
    private notebooks: NoteBook[] = [];

    constructor(
        id: number,
        name: string,
        email: string,
        password: string,
        phone: string,
        age: number
    ) {
        super(id, name, email, password, phone, age);
    }

    addNotebook(notebook: NoteBook): void {
        this.notebooks.push(notebook);
        console.log(`Notebook added to user ${this.name}`);
    }

    removeNotebook(notebookIndex: number): void {
        if (notebookIndex >= 0 && notebookIndex < this.notebooks.length) {
            this.notebooks.splice(notebookIndex, 1);
            console.log(`Notebook removed from user ${this.name}`);
        }
    }

    getNotebooks(): NoteBook[] {
        return [...this.notebooks];
    }

    getNotebooksCount(): number {
        return this.notebooks.length;
    }
}




// ======================== 7. Generics - Data Storage ========================
class Storage<T> {
    private items: T[] = [];

    addItem(item: T): void {
        this.items.push(item);
        console.log(`Item added: ${item}`);
    }

    removeItem(item: T): void {
        const index = this.items.indexOf(item);
        if (index !== -1) {
            this.items.splice(index, 1);
            console.log(`Item removed: ${item}`);
        } else {
            console.log("Item not found");
        }
    }

    getAllItems(): T[] {
        return [...this.items];
    }

    getCount(): number {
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
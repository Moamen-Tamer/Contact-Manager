class contactManager {
        constructor () {
            this.contacts = [];
        }

        addContact (firstName, lastName, age, email, phoneNumber) {
            const contact = {
                id: Date.now() + Math.floor(Math.random() * 1000),
                firstName, 
                lastName,
                age,
                email,
                phoneNumber,
                createdAt: new Date().toISOString()
            };

            this.contacts.push(contact);
            return contact;
        }

        findContact (searchTerm) {
            return this.contacts.filter(contact => contact.id.toString().includes(searchTerm) || contact.email.toLowerCase().includes(searchTerm.toLowerCase()) || contact.phoneNumber.includes(searchTerm));
        }

        getAllContacts () {
            return [...this.contacts];
        }

        updateContacts (id, update) {
            const index = this.contacts.findIndex(contact => contact.id === id);

            if (index !== -1) {
                this.contacts[index] = {...this.contacts[index], ...update};
                return this.contacts[index]
            }

            return null;
        }

        deleteContact (id) {
            this.contacts = this.contacts.filter(contact => contact.id !== id);
            return this.contacts;
        }
}

function dash() {
    console.log("---------------------------------------------");
}

const manager = new contactManager();
const river = manager.addContact("River", "Sond", 20, "riversong2014@gmail.com", "137-721-8534");
manager.addContact("John", "Doe", 19, "johndoe123@gmail.com", "157-073-3472");
manager.addContact("Example", "Tutorial", 35, "example_123@gmail.com", "123-456-7890");

console.log(`all contacts:`, manager.getAllContacts());

dash();

console.log(manager.findContact("137-721-8534"));

dash();

manager.updateContacts(river.id, {
    email: "another_email2010@gmail.com",
    phoneNumber: "894-822-8659"
});

console.log(`all contacts:`, manager.getAllContacts());

dash();

console.log(manager.findContact("894-822-8659"));

dash();

manager.deleteContact(river.id)
console.log(`all contacts:`, manager.getAllContacts());

dash();

console.log("End of program !");

# 📇 Contact Manager

A simple **JavaScript Contact Manager** built with classes.  
This project lets you **add, find, update, and delete contacts**, and shows how core JavaScript concepts can be used to manage data in a real-world scenario.

---

## ✨ Features
- Add new contacts (with unique ID)
- Search contacts by:
  - ID  
  - Email  
  - Phone number  
- Update existing contact details
- Delete contacts
- View all saved contacts
- Timestamps for when each contact was created

---

## 🚀 Usage Example
```js
const manager = new ContactManager();

// Add contacts
const river = manager.addContact("River", "Song", 20, "river@gmail.com", "123-456-7890");
manager.addContact("John", "Doe", 19, "johndoe@gmail.com", "111-222-3333");

// Find a contact
console.log(manager.findContact("Doe"));

// Update a contact
manager.updateContact(river.id, {
  email: "newriver@gmail.com",
  phoneNumber: "999-888-7777"
});

// Delete a contact
manager.deleteContact(river.id);

// View all contacts
console.log(manager.getAllContacts());

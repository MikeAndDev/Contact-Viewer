"use strict";

const contacts = [
    "1|Scott|scott@murach.com|1-559-555-5555",
    "2|Joel|joel@murach.com|1-409-555-5555",
    "3|Mike|mike@murach.com|1-363-555-5555"
];

const menuString = "COMMAND MENU\n" +
    "list - List all contacts\n" +
    "get # - Get contact with the specified number\n" +
    "exit - Exit program";

    let command = "";

    while (command !== "exit") {

        command = prompt(menuString);

        if (command === null) {
            break;
        }

        command = command.toLowerCase().trim();

        if (command === "list") {

            let contactList = "";

            for (let i = 0; i < contacts.length; i++) {
                const fields = contacts[i].split("|");
                contactList += fields[0] + ": " + fields[1] + "\n";
            }

            alert(contactList);
        }

        else if (command.startsWith("get ")) {

            const number = command.substring(4);

            let found = false;

            for (let i = 0; i < contacts.length; i++) {
                const fields = contacts[i].split("|");

                if (fields[0] === number) {
                    alert(
                        "Name: " + fields[1] + "\n" +
                        "Email: " + fields[2] + "\n" +
                        "Phone: " + fields[3]
                    );

                    found = true;
                    break;
                }
            }

            if (!found) {
                alert("Contact not found.")
            }
        }

        else if (command === "exit") {
            alert("Goodbye!");
        }

        else {
            alert("Invalid command.");
        }
    }
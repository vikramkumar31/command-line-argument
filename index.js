#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

class CommandLineApp {
    constructor() {
        this.args = process.argv.slice(2);
    }

    // Helper method to read file lines
    readFileLines(filePath) {
        try {
            if (!fs.existsSync(filePath)) {
                return null;
            }
            const content = fs.readFileSync(filePath, 'utf8');
            return content.trim() === '' ? [] : content.trim().split('\n');
        } catch (error) {
            console.error(`Error reading file: ${error.message}`);
            process.exit(1);
        }
    }

    // Helper method to write file lines
    writeFileLines(filePath, lines) {
        try {
            const content = lines.length === 0 ? '' : lines.join('\n') + '\n';
            fs.writeFileSync(filePath, content, 'utf8');
        } catch (error) {
            console.error(`Error writing file: ${error.message}`);
            process.exit(1);
        }
    }

    // Read command
    read(filePath) {
        const lines = this.readFileLines(filePath);
        
        if (lines === null) {
            console.log(`No file found: ${filePath}`);
            return;
        }

        if (lines.length === 0) {
            console.log(`File ${filePath} is empty.`);
            return;
        }

        lines.forEach((line, index) => {
            console.log(`${index + 1}. ${line}`);
        });
    }

    // List command (alias of read with total count)
    list(filePath) {
        const lines = this.readFileLines(filePath);
        
        if (lines === null) {
            console.log(`No file found: ${filePath}`);
            return;
        }

        if (lines.length === 0) {
            console.log(`File ${filePath} is empty.`);
            console.log('Total records: 0');
            return;
        }

        lines.forEach((line, index) => {
            console.log(`${index + 1}. ${line}`);
        });
        console.log(`Total records: ${lines.length}`);
    }

    // Create command
    create(filePath, record) {
        let lines = this.readFileLines(filePath);
        
        if (lines === null) {
            lines = [];
        }

        lines.push(record);
        this.writeFileLines(filePath, lines);
        
        console.log(`Created record #${lines.length}`);
    }

    // Update command
    update(filePath, lineNumber, newRecord) {
        const lines = this.readFileLines(filePath);
        
        if (lines === null) {
            console.log(`No file found: ${filePath}`);
            process.exit(1);
        }

        const index = parseInt(lineNumber) - 1;
        
        if (index < 0 || index >= lines.length) {
            console.log(`Error: Line number ${lineNumber} does not exist.`);
            process.exit(1);
        }

        lines[index] = newRecord;
        this.writeFileLines(filePath, lines);
        
        console.log(`Updated record #${lineNumber}`);
    }

    // Delete command
    delete(filePath, lineNumber) {
        const lines = this.readFileLines(filePath);
        
        if (lines === null) {
            console.log(`No file found: ${filePath}`);
            process.exit(1);
        }

        const index = parseInt(lineNumber) - 1;
        
        if (index < 0 || index >= lines.length) {
            console.log(`Error: Line number ${lineNumber} does not exist.`);
            process.exit(1);
        }

        lines.splice(index, 1);
        this.writeFileLines(filePath, lines);
        
        console.log(`Deleted record #${lineNumber}`);
    }

    // Register command
    register(email, password) {
        const filePath = 'users.txt';
        let lines = this.readFileLines(filePath);
        
        if (lines === null) {
            lines = [];
        }

        // Check if email already exists
        for (const line of lines) {
            if (line.trim() === '') continue;
            try {
                const user = JSON.parse(line);
                if (user.email === email) {
                    console.log('User already exists');
                    process.exit(1);
                }
            } catch (error) {
                console.error(`Error parsing user data: ${error.message}`);
                process.exit(1);
            }
        }

        // Add new user
        const newUser = { email, password };
        lines.push(JSON.stringify(newUser));
        this.writeFileLines(filePath, lines);
        
        console.log(`Registered ${email}`);
    }

    // Login command
    login(email, password) {
        const filePath = 'users.txt';
        const lines = this.readFileLines(filePath);
        
        if (lines === null) {
            console.log('Invalid credentials');
            process.exit(1);
        }

        for (const line of lines) {
            if (line.trim() === '') continue;
            try {
                const user = JSON.parse(line);
                if (user.email === email && user.password === password) {
                    console.log('Login successful');
                    process.exit(0);
                }
            } catch (error) {
                console.error(`Error parsing user data: ${error.message}`);
                process.exit(1);
            }
        }

        console.log('Invalid credentials');
        process.exit(1);
    }

    // Main execution method
    run() {
        if (this.args.length === 0) {
            this.showHelp();
            return;
        }

        const command = this.args[0].toLowerCase();

        switch (command) {
            case 'read':
                if (this.args.length !== 2) {
                    console.log('Usage: node index.js read <filename>');
                    process.exit(1);
                }
                this.read(this.args[1]);
                break;

            case 'list':
                if (this.args.length !== 2) {
                    console.log('Usage: node index.js list <filename>');
                    process.exit(1);
                }
                this.list(this.args[1]);
                break;

            case 'create':
                if (this.args.length !== 3) {
                    console.log('Usage: node index.js create <filename> "record text"');
                    process.exit(1);
                }
                this.create(this.args[1], this.args[2]);
                break;

            case 'update':
                if (this.args.length !== 4) {
                    console.log('Usage: node index.js update <filename> <line_number> "new text"');
                    process.exit(1);
                }
                this.update(this.args[1], this.args[2], this.args[3]);
                break;

            case 'delete':
                if (this.args.length !== 3) {
                    console.log('Usage: node index.js delete <filename> <line_number>');
                    process.exit(1);
                }
                this.delete(this.args[1], this.args[2]);
                break;

            case 'register':
                if (this.args.length !== 3) {
                    console.log('Usage: node index.js register <email> <password>');
                    process.exit(1);
                }
                this.register(this.args[1], this.args[2]);
                break;

            case 'login':
                if (this.args.length !== 3) {
                    console.log('Usage: node index.js login <email> <password>');
                    process.exit(1);
                }
                this.login(this.args[1], this.args[2]);
                break;

            default:
                console.log(`Unknown command: ${command}`);
                this.showHelp();
                process.exit(1);
        }
    }

    // Show help information
    showHelp() {
        console.log('Command-line CRUD & Auth Application');
        console.log('=====================================');
        console.log('');
        console.log('Data Operations:');
        console.log('  node index.js read <filename>              - Read and display file contents');
        console.log('  node index.js list <filename>              - List all records with count');
        console.log('  node index.js create <filename> "text"     - Create new record');
        console.log('  node index.js update <filename> <line> "text" - Update specific record');
        console.log('  node index.js delete <filename> <line>     - Delete specific record');
        console.log('');
        console.log('User Authentication:');
        console.log('  node index.js register <email> <password>  - Register new user');
        console.log('  node index.js login <email> <password>     - Login user');
        console.log('');
        console.log('Examples:');
        console.log('  node index.js create data.txt "Buy groceries"');
        console.log('  node index.js update data.txt 1 "Buy organic groceries"');
        console.log('  node index.js register user@example.com mypassword');
        console.log('  node index.js login user@example.com mypassword');
    }
}

// Create and run the application
const app = new CommandLineApp();
app.run();

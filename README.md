# Command-line CRUD & Authentication Application

A Node.js command-line application that performs file-based CRUD operations and simple user authentication using command-line arguments.

## Features

- **File-based CRUD operations** on text files
- **User authentication** with registration and login
- **Plain text storage** for data records
- **JSON-lines format** for user credentials
- Uses only Node.js built-in modules (no external dependencies)

## Installation

1. Clone or download this repository
2. Navigate to the project directory
3. Make sure you have Node.js installed

## Usage

### Data Operations

#### Read File Contents
```bash
node index.js read data.txt
```
Reads and displays the contents of `data.txt` with line numbers.

#### List All Records
```bash
node index.js list data.txt
```
Similar to read but also shows the total count of records.

#### Create New Record
```bash
node index.js create data.txt "Buy groceries"
```
Appends a new record to the end of the file.

#### Update Existing Record
```bash
node index.js update data.txt 2 "Updated text for line 2"
```
Updates the record at the specified line number (1-based index).

#### Delete Record
```bash
node index.js delete data.txt 3
```
Removes the record at the specified line number and compacts the file.

### User Authentication

#### Register New User
```bash
node index.js register alice@gmail.com alice123
```
Registers a new user with email and password. Email must be unique.

#### Login User
```bash
node index.js login alice@gmail.com alice123
```
Authenticates a user with email and password.

## File Structure

```
command-line-argument/
├─ index.js          # Main application entry point
├─ data.txt          # Sample data file (optional)
├─ users.txt         # User credentials file (optional)
├─ README.md         # This file
├─ .gitignore        # Git ignore file
```

## File Formats

### data.txt
Each line represents a single record:
```
Visit Mumbai
Book hotel
Take train
```

### users.txt
Each line is a JSON object containing user credentials:
```json
{"email":"alice@gmail.com","password":"alice123"}
{"email":"bob@gmail.com","password":"bobpwd"}
```

## Examples

### Complete Workflow Example

```bash
# Create a new data file with some records
node index.js create todo.txt "Learn Node.js"
node index.js create todo.txt "Build CLI app"
node index.js create todo.txt "Write documentation"

# List all records
node index.js list todo.txt

# Update a record
node index.js update todo.txt 2 "Build awesome CLI app"

# Delete a record
node index.js delete todo.txt 1

# Register a new user
node index.js register john@example.com password123

# Login
node index.js login john@example.com password123
```

## Error Handling

- **File not found**: Displays appropriate error message
- **Invalid line numbers**: Shows error for non-existent line numbers
- **Duplicate users**: Prevents registration of users with existing emails
- **Invalid credentials**: Shows error message for failed login attempts
- **Invalid arguments**: Displays usage information for incorrect command syntax

## Command Reference

| Command | Arguments | Description |
|---------|-----------|-------------|
| `read` | `<filename>` | Read and display file contents |
| `list` | `<filename>` | List all records with total count |
| `create` | `<filename> "text"` | Create new record |
| `update` | `<filename> <line> "text"` | Update existing record |
| `delete` | `<filename> <line>` | Delete record |
| `register` | `<email> <password>` | Register new user |
| `login` | `<email> <password>` | Login user |

## Requirements Met

- ✅ Uses only Node.js built-in modules (`fs`, `path`)
- ✅ Plain text files for data storage
- ✅ JSON-lines format for user credentials
- ✅ Line-based record system
- ✅ Proper error handling and user feedback
- ✅ Command-line argument parsing
- ✅ All specified commands implemented
- ✅ Exit codes for authentication (0 for success, 1 for failure)

## License

This project is for educational purposes.

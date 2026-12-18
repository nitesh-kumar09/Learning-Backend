# Node.js Backend Learning Notes

A collection of beginner exercises and notes covering terminal basics, running Node.js scripts, file system operations, and creating an HTTP server.

## Folder Structure

1. **`Learning about Terminal/`**
   - `notes.md`: Reference notes for terminal shells (Command Prompt, PowerShell, Azure Cloud Shell, Git Bash), common file/directory commands (`ls`, `cd`, `touch`, `mkdir`, `cp`, `mv`, `rm`, `cat`), and terminal editors (`nano`, `vim`).
   - `test.sh`: Simple Bash script demonstrating variables and arithmetic (`$((num1+num2))`).
   - `app.js`: Basic JavaScript variables and function example.

2. **`01_running_first_code_of_nodejs/`**
   - `script.js`: Demonstrates importing the built-in `fs` module, reading `text.txt` synchronously with `fs.readFileSync()`, converting the returned `Buffer` to a string, and inspecting `globalThis`.
   - `text.txt`: Sample text file read by `script.js`.

3. **`02_whyNodeJs/`**
   - `script.js`: Demonstrates writing to a file in another directory using `fs.writeFileSync()` and reading it back with `fs.readFileSync()`.
   - `server.js`: Creates a basic HTTP server using Node.js's built-in `http` module (`http.createServer`) listening on port `3000`.

## How to Run

Make sure [Node.js](https://nodejs.org/) is installed, then run any script from its folder:

```bash
# 1. Run the first Node.js script
cd 01_running_first_code_of_nodejs
node script.js

# 2. Run the file write/read script
cd ../02_whyNodeJs
node script.js

# 3. Start the HTTP server (visit http://localhost:3000 in your browser)
node server.js
```

To run the Bash script in Git Bash / WSL / Linux / macOS:

```bash
cd "Learning about Terminal"
bash test.sh
```

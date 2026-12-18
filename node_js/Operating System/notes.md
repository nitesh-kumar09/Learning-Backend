# Operating System (OS)

## 1. What is an Operating System?

### Definition

An **Operating System (OS)** is system software that manages computer hardware and software resources and provides an environment in which applications can execute.

It acts as an intermediary between the user, applications, and computer hardware.

In simple words, an OS manages the computer and allows applications to use hardware resources such as CPU, RAM, storage, keyboard, and network.

### Real-World Example

When you open Google Chrome on Windows:

1. You click the Chrome icon.
2. The operating system loads Chrome into memory (RAM).
3. The OS allocates CPU time to execute Chrome.
4. Chrome requests access to files, network, and other resources.
5. The OS manages these requests and communicates with hardware.

Without an operating system, managing hardware and running applications would be much more difficult.

### Examples of Operating Systems

- Windows
- Linux
- macOS
- Android
- iOS

### Main Responsibilities of an OS

| Responsibility | Explanation | Real-World Example |
|---|---|---|
| Process Management | Creates, schedules, and terminates processes. | Running Chrome and VS Code together. |
| Memory Management | Allocates and manages RAM. | Giving memory to Chrome. |
| File Management | Organizes and manages files and directories. | Creating, reading, and deleting files. |
| Device Management | Manages hardware devices through drivers. | Using a keyboard or printer. |
| Security | Controls access and permissions. | Requiring a password to access an account. |
| CPU Scheduling | Decides which process gets CPU execution time. | Switching between running applications. |
| Networking | Manages network communication. | Connecting to the internet. |

---

## 2. OS and Kernel

### What is a Kernel?

The **Kernel is the core component of an operating system**. It manages communication between software and hardware and controls important system resources.

It runs with privileged access to hardware and provides essential services to applications through system calls.

In simple words:

- OS = Complete operating system.
- Kernel = Core part of the operating system.

### OS vs Kernel

| Operating System | Kernel |
|---|---|
| Complete system software. | Core component of the OS. |
| Provides an environment for users and applications. | Manages hardware and system resources. |
| Includes kernel and other system components. | Handles low-level operations. |
| Example: Ubuntu, Windows 11. | Example: Linux kernel, Windows NT kernel. |

### How OS and Kernel Work Together

Example: You save a file in VS Code.

1. VS Code requests the OS to save a file.
2. The request reaches the kernel through system calls.
3. The kernel handles the filesystem operation.
4. The storage device driver communicates with the hardware.
5. The file is written to storage.
6. The result is returned to VS Code.

### Important Responsibilities of the Kernel

1. Process Management
2. Memory Management
3. CPU Scheduling
4. Device Management
5. File System Operations
6. Interrupt Handling
7. System Call Handling

### What is a System Call?

A **System Call** is a controlled mechanism through which an application requests a service from the operating system kernel.

Applications cannot directly perform every privileged hardware operation. They request the required service through system calls.

Examples:

- `open()` - Open a file.
- `read()` - Read data.
- `write()` - Write data.
- `close()` - Close a file.
- `fork()` - Create a new process on Unix-like systems.

Real-world example:

When a Node.js application reads a file using `fs.readFile()`, Node.js eventually relies on operating-system facilities to access the file.

---

## 3. CPU Cores and Logical Cores

### What is a CPU?

**CPU (Central Processing Unit)** is the primary processor responsible for executing program instructions and performing calculations.

It is commonly called the brain of the computer.

### What is a Physical Core?

A **Physical Core** is an actual independent processing unit inside a CPU that can execute instructions.

More physical cores generally allow more tasks to execute in parallel.

Example:

A CPU with 4 physical cores has four physical processing units.

### What is a Logical Core?

A **Logical Core** is a processing unit exposed to the operating system by the CPU.

With technologies such as Intel Hyper-Threading or AMD SMT (Simultaneous Multithreading), one physical core can expose multiple logical processors.

Example:

A CPU has:
- 4 Physical Cores
- 8 Logical Cores

Each physical core exposes 2 logical processors.

The OS sees 8 logical processors and can schedule work across them.

### Physical Cores vs Logical Cores

| Physical Cores | Logical Cores |
|---|---|
| Actual hardware processing units. | Execution contexts exposed to the OS. |
| Execute instructions independently. | Share physical core execution resources when using SMT. |
| Provide physical processing capacity. | Help improve utilization and throughput. |
| Example: 4 cores. | Example: 8 logical processors. |

**Important:** 8 logical cores do not provide the same performance as 8 physical cores. SMT improves utilization, but the two logical processors on one physical core share execution resources.

### Real-World Example

Suppose you are working on your computer:

- Running VS Code.
- Running a Next.js development server.
- Running a Node.js backend.
- Using Chrome.
- Listening to music.

The operating system schedules their execution across available logical processors.

More cores can help with parallel workloads, but performance also depends on CPU speed, memory, workload, and software design.

### How to Check CPU Cores on Windows

Open PowerShell or Command Prompt:

```powershell
Get-CimInstance Win32_Processor | Select-Object Name, NumberOfCores, NumberOfLogicalProcessors
```

Another option:

```cmd
wmic cpu get Name,NumberOfCores,NumberOfLogicalProcessors
```

You can also check:

Task Manager → Performance → CPU

Look for:
- Cores
- Logical processors

### Important Terms

- **Multicore Processor:** A CPU containing multiple physical cores.
- **Multithreading:** A technique that allows multiple threads of execution.
- **Hyper-Threading:** Intel's implementation of SMT.
- **SMT:** Simultaneous Multithreading, a CPU technology that exposes multiple logical processors per physical core.

---

## 4. Processes

### What is a Process?

A **Process is an instance of a program that is currently executing.**

When you run a program, the operating system creates a process and allocates the resources it needs.

A process includes:
- Program instructions.
- Memory space.
- Process ID (PID).
- CPU execution state.
- Open files and other resources.
- One or more threads.

### Program vs Process

| Program | Process |
|---|---|
| A passive set of instructions stored on storage. | An executing instance of a program. |
| Does not need to be running. | Exists while the program is executing. |
| Stored as a file. | Managed by the OS. |
| Example: chrome.exe on disk. | Example: Running Chrome process. |

### Real-World Example

When you open Google Chrome:

1. The Chrome executable is loaded.
2. The OS creates one or more processes.
3. Memory is allocated.
4. The OS assigns process IDs.
5. CPU time is scheduled.
6. Chrome starts executing.

Modern browsers often use multiple processes for tabs, rendering, extensions, and other tasks.

### What is a PID?

**PID (Process ID)** is a unique identifier assigned by the operating system to a process.

It helps the OS and system tools identify and manage processes.

Example:

```text
PID     Process
1024    chrome.exe
2048    node.exe
3056    Code.exe
```

These are illustrative values.

### How to Check Running Processes

Windows CMD:

```cmd
tasklist
```

PowerShell:

```powershell
Get-Process
```

Linux:

```bash
ps aux
```

Linux process monitoring:

```bash
top
```

### Process States

A process moves through different states during its lifecycle.

| State | Meaning |
|---|---|
| New | Process is being created. |
| Ready | Process is ready and waiting for CPU time. |
| Running | Process is currently executing on a CPU. |
| Waiting / Blocked | Process is waiting for an event or resource, such as I/O completion. |
| Terminated | Process has finished or has been stopped. |

### Process Lifecycle

```text
          New
           |
           v
         Ready <----------+
           |              |
           v              |
        Running            |
        /      \           |
       v        v          |
   Waiting   Terminated    |
       |                   |
       +-------------------+
           I/O completed
```

A running process may return to the ready state when it is preempted by the scheduler.

### What is Multitasking?

**Multitasking** is the ability of an operating system to manage multiple tasks so that they make progress during overlapping periods.

Example:

You are:
- Downloading a file.
- Watching a YouTube video.
- Writing code in VS Code.
- Running a Node.js server.

The OS schedules CPU execution and manages I/O so these activities can progress together.

On multicore CPUs, some tasks can genuinely execute in parallel.

### What is Context Switching?

**Context Switching** is the process of saving the execution state of one process or thread and restoring the state of another so the CPU can switch between them.

Example:

1. CPU executes Process A.
2. OS scheduler decides to run Process B.
3. Current execution state of A is saved.
4. Execution state of B is restored.
5. CPU continues executing B.

Context switching allows the OS to share CPU resources between multiple processes and threads.

---

## 5. Practical Connection with Backend Development

Consider running a Node.js application:

```bash
node server.js
```

What happens?

1. The OS creates a process for Node.js.
2. Memory is allocated to the process.
3. Node.js executes your JavaScript application.
4. The application starts an HTTP server.
5. The OS manages network communication.
6. The process continues running until it exits or is terminated.

Check the Node.js process:

Windows:

```cmd
tasklist | findstr node
```

PowerShell:

```powershell
Get-Process node
```

Linux:

```bash
ps aux | grep node
```

### Important Difference: Process vs Thread

| Process | Thread |
|---|---|
| An executing program instance. | A unit of execution within a process. |
| Has its own virtual address space. | Threads within a process share its address space. |
| Has its own process resources. | Shares many process resources. |
| Communication between processes often requires IPC. | Threads can communicate through shared memory. |

**Node.js Example:**

A Node.js application normally runs JavaScript on its main event-loop thread. It can also use worker threads for CPU-intensive JavaScript tasks. Node.js and its libraries may use additional threads for certain operations.

---

## 6. Quick Revision

| Topic | Remember This |
|---|---|
| Operating System | Manages hardware and software resources. |
| Kernel | Core component of the OS. |
| System Call | Mechanism for requesting kernel services. |
| CPU | Executes program instructions. |
| Physical Core | Actual processing unit inside a CPU. |
| Logical Core | Execution context exposed to the OS. |
| Program | Passive instructions stored on disk. |
| Process | An executing instance of a program. |
| PID | Unique process identifier. |
| Thread | Unit of execution within a process. |
| Multitasking | Managing multiple tasks concurrently. |
| Context Switching | Switching CPU execution between tasks. |

---

## 7. Interview Questions

1. What is an operating system?
2. What are the main responsibilities of an OS?
3. What is the difference between an OS and a kernel?
4. What is a system call?
5. What is the difference between physical cores and logical cores?
6. What is the difference between a program and a process?
7. What is a PID?
8. What are the different process states?
9. What is multitasking?
10. What is context switching?
11. What is the difference between a process and a thread?
12. How does the operating system manage CPU resources?
13. How can you check running processes in Windows and Linux?
14. What happens when you execute `node server.js`?

## 8. Practice Tasks

- [ ] Check your CPU physical cores and logical processors.
- [ ] Open Chrome and VS Code and inspect their processes.
- [ ] Find the PID of your Node.js application.
- [ ] Start a Node.js server and terminate it.
- [ ] Observe running processes using Task Manager.
- [ ] Practice `tasklist`, `Get-Process`, and `ps aux`.
- [ ] Explain the difference between a program, process, and thread without looking at your notes.

**Learning Goal:** Understand how the operating system manages applications, memory, CPU execution, and hardware. These concepts will help you understand Node.js, backend development, performance, and server management.
// Application Data Structure
const appData = {
    // Module metadata
    modules: {
        basics: {
            title: "Computer Basics",
            description: "Fundamental concepts from beginner to advanced level",
            topicCount: 15,
            icon: "desktop"
        },
        shortcuts: {
            title: "Essential Shortcuts",
            description: "Keyboard shortcuts for efficient computer usage",
            topicCount: 24,
            icon: "keyboard"
        },
        windows: {
            title: "Windows OS",
            description: "Windows operating system features and shortcuts",
            topicCount: 12,
            icon: "windows"
        },
        internet: {
            title: "Internet & Browser",
            description: "Internet concepts and browser shortcuts",
            topicCount: 8,
            icon: "globe"
        },
        components: {
            title: "Hardware Components",
            description: "Computer hardware parts and their functions",
            topicCount: 10,
            icon: "microchip"
        }
    },

    // Computer Basics Topics (Q&A format with diagrams)
   basicsTopics: [
    {
        id: 1,
        title: "What is a Computer?",
        content: [
            "A computer is an **electronic machine** that works using electricity. It is designed to accept data, process it according to given instructions, and produce useful output.",
            "The main purpose of a computer is to make human work **easy, fast, and accurate**. Work that may take hours or days for humans can be completed in seconds by a computer.",
            "A computer does not have its own intelligence or feelings. It cannot think or take decisions by itself. It only works according to the instructions given by humans, which are called programs."
        ],
        example: {
            title: "Real-life Example",
            content: "When you type a document using MS Word, typing is input, the computer processes the text, shows it on screen as output, and saves it in memory for future use."
        }
    },

    {
        id: 2,
        title: "Data, Information, and Instructions",
        content: [
            "**Data** refers to raw facts and figures that do not have meaning by themselves. Data can be numbers, letters, images, or sounds.",
            "**Information** is processed data that is meaningful and useful. When data is arranged, calculated, or summarized, it becomes information.",
            "**Instructions** are commands given to the computer to tell it what to do. A collection of instructions is called a **program**."
        ],
        example: {
            title: "Example",
            content: "Marks: 40, 55, 65 are data. Total = 160, Percentage = 53.33%, Result = Pass is information."
        }
    },

    {
        id: 3,
        title: "Working of Computer (IPO Cycle)",
        content: [
            "A computer works on the **Input–Process–Output (IPO) cycle**, which explains how data flows inside a computer.",
            "**Input** means giving data to the computer using input devices like keyboard or mouse.",
            "**Process** means performing calculations or logical operations on the input data using the CPU.",
            "**Output** means displaying the result to the user through monitor, printer, or speaker.",
            "**Storage** means saving the data or output for future use."
        ]
    },

    {
        id: 4,
        title: "Characteristics of Computer",
        content: [
            "**Speed**: A computer works very fast and can perform millions of calculations in a second.",
            "**Accuracy**: A computer gives correct results if the input and instructions are correct.",
            "**Diligence**: A computer never gets tired and can work continuously.",
            "**Storage Capacity**: A computer can store a very large amount of data.",
            "**Automation**: Once instructions are given, the computer works automatically.",
            "**Versatility**: A computer can perform many different tasks."
        ]
    },

    {
        id: 5,
        title: "Types of Computers",
        content: [
            "**Supercomputers** are the fastest and most powerful computers. They are used for weather forecasting and scientific research.",
            "**Mainframe Computers** are used in banks and large organizations where many users work at the same time.",
            "**Microcomputers** are personal computers used by individuals."
        ]
    },

    {
        id: 6,
        title: "Memory and Storage",
        content: [
            "Memory is used to store data, instructions, and results in a computer.",
            "**Primary Memory** is fast and directly connected to CPU.",
            "RAM is temporary memory and loses data when power is off.",
            "ROM is permanent memory and stores startup instructions.",
            "**Secondary Memory** stores data permanently and has large storage capacity."
        ]
    },

    {
        id: 7,
        title: "Primary Memory (RAM and ROM)",
        content: [
            "**RAM (Random Access Memory)** stores data temporarily. It is cleared when the computer is switched off.",
            "RAM helps the computer work fast while programs are running.",
            "**ROM (Read Only Memory)** stores important instructions needed to start the computer.",
            "Data in ROM is permanent and cannot be easily changed."
        ]
    },

    {
        id: 8,
        title: "Secondary Memory",
        content: [
            "Secondary memory is used to store data permanently.",
            "It has larger storage capacity but is slower than primary memory.",
            "Examples include hard disk, SSD, pen drive, CD, and DVD."
        ]
    },

    {
        id: 9,
        title: "Input Devices",
        content: [
            "Input devices are used to enter data into the computer.",
            "Keyboard is used for typing text and numbers.",
            "Mouse is used for pointing and clicking.",
            "Scanner copies text or images from paper.",
            "Microphone is used for voice input.",
            "OCR reads printed text, OMR reads answer sheets, MICR reads bank cheques."
        ]
    },

    {
        id: 10,
        title: "Output Devices",
        content: [
            "Output devices are used to display the result of processing.",
            "Monitor shows text, images, and videos.",
            "Printer prints information on paper.",
            "Speakers produce sound.",
            "Projector displays output on a large screen."
        ]
    },

    {
        id: 11,
        title: "Hardware",
        content: [
            "Hardware includes all physical parts of a computer that we can touch.",
            "Examples are keyboard, mouse, monitor, CPU, printer, and scanner.",
            "Hardware cannot work without software."
        ]
    },

    {
        id: 12,
        title: "Software",
        content: [
            "Software is a set of programs or instructions that tell the computer what to do.",
            "Software cannot be seen or touched.",
            "Without software, hardware cannot function."
        ]
    },

    {
        id: 13,
        title: "Types of Software",
        content: [
            "**System Software** controls the computer system, such as Operating System.",
            "**Application Software** helps users perform tasks like writing or browsing.",
            "**Utility Software** helps in maintenance and protection of computer."
        ]
    },

    {
        id: 14,
        title: "Operating System (OS)",
        content: [
            "An Operating System is the most important software of a computer.",
            "It acts as an interface between the user and computer hardware.",
            "It manages memory, processor, files, and devices.",
            "Without OS, a computer cannot work."
        ]
    },

    {
        id: 15,
        title: "File and Folder",
        content: [
            "A file is a collection of data stored with a name.",
            "A folder is used to store and organize files.",
            "File extensions show the type of file, such as .txt, .jpg, .pdf."
        ]
    },

    {
        id: 16,
        title: "Computer Network",
        content: [
            "A computer network is a group of computers connected to share data and resources.",
            "Networking helps in sharing files, printers, and internet connection."
        ]
    },

    {
        id: 17,
        title: "Types of Network (LAN, MAN, WAN)",
        content: [
            "**LAN (Local Area Network)** connects computers in a small area like school or office.",
            "**MAN (Metropolitan Area Network)** connects computers within a city.",
            "**WAN (Wide Area Network)** connects computers across countries and continents."
        ]
    },

    {
        id: 18,
        title: "Internet",
        content: [
            "The Internet is the largest network in the world connecting millions of computers.",
            "It allows communication, online education, shopping, and information sharing.",
            "Web browsers are used to access websites and search engines help find information."
        ]
    }
],


    // Keyboard Shortcuts Data
    shortcuts: [
        {
            id: 1,
            keys: ["Ctrl", "C"],
            action: "Copy selected text or files",
            description: "Copies the selected item to clipboard. You can then paste it elsewhere.",
            category: "general",
            difficulty: "beginner",
            beginnerTip: "First select text by dragging mouse over it, then press Ctrl+C"
        },
        {
            id: 2,
            keys: ["Ctrl", "V"],
            action: "Paste copied text or files",
            description: "Pastes the item from clipboard to current location.",
            category: "general",
            difficulty: "beginner",
            beginnerTip: "Click where you want to paste, then press Ctrl+V"
        },
        {
            id: 3,
            keys: ["Ctrl", "X"],
            action: "Cut selected text or files",
            description: "Cuts (removes) selected item and copies it to clipboard.",
            category: "general",
            difficulty: "beginner",
            beginnerTip: "Use this when you want to move text instead of copy"
        },
        {
            id: 4,
            keys: ["Ctrl", "Z"],
            action: "Undo last action",
            description: "Reverses your last action. Can usually be pressed multiple times.",
            category: "general",
            difficulty: "beginner",
            beginnerTip: "Like an 'Oops' button for computer mistakes"
        },
        {
            id: 5,
            keys: ["Ctrl", "Y"],
            action: "Redo last action",
            description: "Re-applies action that was undone with Ctrl+Z.",
            category: "general",
            difficulty: "beginner",
            beginnerTip: "Use after Ctrl+Z if you change your mind"
        },
        {
            id: 6,
            keys: ["Ctrl", "S"],
            action: "Save current document",
            description: "Saves the current file/document. Crucial for not losing work.",
            category: "general",
            difficulty: "beginner",
            beginnerTip: "Press every few minutes while working"
        },
        {
            id: 7,
            keys: ["Ctrl", "A"],
            action: "Select all items",
            description: "Selects everything in current document, folder, or window.",
            category: "general",
            difficulty: "beginner",
            beginnerTip: "Great for when you want to copy or delete everything"
        },
        {
            id: 8,
            keys: ["Ctrl", "F"],
            action: "Find text",
            description: "Opens search box to find specific text in document or webpage.",
            category: "general",
            difficulty: "beginner",
            beginnerTip: "Type what you're looking for in the box that appears"
        },
        {
            id: 9,
            keys: ["Ctrl", "P"],
            action: "Print document",
            description: "Opens print dialog box for printing current document.",
            category: "general",
            difficulty: "beginner",
            beginnerTip: "Make sure printer is connected and turned on"
        },
        {
            id: 10,
            keys: ["Win", "D"],
            action: "Show desktop",
            description: "Minimizes all windows to show desktop. Press again to restore.",
            category: "windows",
            difficulty: "beginner",
            beginnerTip: "Quick way to see desktop icons when many windows are open"
        },
        {
            id: 11,
            keys: ["Win", "E"],
            action: "Open File Explorer",
            description: "Opens File Explorer (previously called My Computer).",
            category: "windows",
            difficulty: "beginner",
            beginnerTip: "This is where you browse files on your computer"
        },
        {
            id: 12,
            keys: ["Alt", "Tab"],
            action: "Switch between windows",
            description: "Switches between open applications/windows.",
            category: "windows",
            difficulty: "intermediate",
            beginnerTip: "Hold Alt and press Tab repeatedly to see all open windows"
        },
        {
            id: 13,
            keys: ["Ctrl", "Shift", "Esc"],
            action: "Open Task Manager",
            description: "Opens Task Manager directly (for managing running programs).",
            category: "windows",
            difficulty: "intermediate",
            beginnerTip: "Use when a program freezes and won't close normally"
        },
        {
            id: 14,
            keys: ["Win", "L"],
            action: "Lock computer",
            description: "Locks computer screen, requiring password to unlock.",
            category: "windows",
            difficulty: "beginner",
            beginnerTip: "Use when leaving computer unattended temporarily"
        },
        {
            id: 15,
            keys: ["Ctrl", "T"],
            action: "New browser tab",
            description: "Opens new tab in web browser.",
            category: "browser",
            difficulty: "beginner",
            beginnerTip: "Tabs let you open multiple websites without new windows"
        },
        {
            id: 16,
            keys: ["Ctrl", "W"],
            action: "Close current tab",
            description: "Closes current browser tab.",
            category: "browser",
            difficulty: "beginner",
            beginnerTip: "You can reopen closed tabs with Ctrl+Shift+T"
        },
        {
            id: 17,
            keys: ["Ctrl", "Shift", "T"],
            action: "Reopen closed tab",
            description: "Reopens last closed browser tab.",
            category: "browser",
            difficulty: "beginner",
            beginnerTip: "Like 'undo' for closing browser tabs"
        },
        {
            id: 18,
            keys: ["F5"],
            action: "Refresh page",
            description: "Reloads current webpage.",
            category: "browser",
            difficulty: "beginner",
            beginnerTip: "Use when page doesn't load properly or to see updates"
        },
        {
            id: 19,
            keys: ["Ctrl", "H"],
            action: "Open history",
            description: "Opens browsing history in browser.",
            category: "browser",
            difficulty: "beginner",
            beginnerTip: "Shows all websites you've visited recently"
        },
        {
            id: 20,
            keys: ["Ctrl", "J"],
            action: "Open downloads",
            description: "Opens downloads folder in browser.",
            category: "browser",
            difficulty: "beginner",
            beginnerTip: "Shows files you've downloaded from internet"
        },
        {
            id: 21,
            keys: ["F2"],
            action: "Rename file/folder",
            description: "Renames selected file or folder in File Explorer.",
            category: "windows",
            difficulty: "beginner",
            beginnerTip: "Click file once, press F2, type new name, press Enter"
        },
        {
            id: 22,
            keys: ["Win", "I"],
            action: "Open Settings",
            description: "Opens Windows Settings app.",
            category: "windows",
            difficulty: "beginner",
            beginnerTip: "Where you change computer settings like Wi-Fi, display, etc."
        },
        {
            id: 23,
            keys: ["Win", "R"],
            action: "Open Run dialog",
            description: "Opens Run command box for running commands.",
            category: "windows",
            difficulty: "intermediate",
            beginnerTip: "Type 'cmd' and press Enter to open Command Prompt"
        },
        {
            id: 24,
            keys: ["Ctrl", "Shift", "N"],
            action: "New folder",
            description: "Creates new folder in File Explorer.",
            category: "windows",
            difficulty: "beginner",
            beginnerTip: "Great for organizing files into groups"
        }
    ],

    // Quick reference tips
    quickTips: [
        "Computers understand only binary (0 and 1). Every letter, number, and image is converted to binary.",
        "The first computer mouse was made of wood in 1964 by Douglas Engelbart.",
        "RAM is temporary memory that gets erased when computer is turned off.",
        "CPU is called the 'brain' of computer because it processes all instructions.",
        "Hard disk stores your operating system, programs, and files permanently.",
        "Internet and WWW are different: Internet is the network, WWW is the websites.",
        "Antivirus software should be updated regularly for protection.",
        "Always save your work frequently (Ctrl+S) to avoid data loss.",
        "You can have multiple tabs open in browser for different websites.",
        "Cloud storage lets you save files online and access from anywhere."
    ]
};
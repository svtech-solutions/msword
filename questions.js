const allQuestions = [
    {
        question: "What is MS Word mainly used for?",
        options: ["Word Processing", "Video Editing", "Programming", "Database"],
        answer: "Word Processing"
    },
    {
        question: "Which extension is used for MS Word files?",
        options: [".docx", ".pptx", ".xlsx", ".jpg"],
        answer: ".docx"
    },
    {
        question: "Shortcut key to save a document?",
        options: ["Ctrl + S", "Ctrl + P", "Ctrl + O", "Ctrl + D"],
        answer: "Ctrl + S"
    },
    {
        question: "Shortcut key to open a document?",
        options: ["Ctrl + O", "Ctrl + N", "Ctrl + W", "Ctrl + F"],
        answer: "Ctrl + O"
    },
    {
        question: "Shortcut key for new document?",
        options: ["Ctrl + N", "Ctrl + M", "Ctrl + A", "Ctrl + T"],
        answer: "Ctrl + N"
    },
    {
        question: "Which tab contains font options?",
        options: ["Home", "Insert", "Review", "View"],
        answer: "Home"
    },
    {
        question: "Which tab is used to insert pictures?",
        options: ["Insert", "Home", "Mailings", "Layout"],
        answer: "Insert"
    },
    {
        question: "Which tab is used for page margins?",
        options: ["Layout", "Review", "References", "Help"],
        answer: "Layout"
    },
    {
        question: "Which option changes text size?",
        options: ["Font Size", "Zoom", "Indent", "Margin"],
        answer: "Font Size"
    },
    {
        question: "Shortcut key for copy?",
        options: ["Ctrl + C", "Ctrl + X", "Ctrl + V", "Ctrl + Z"],
        answer: "Ctrl + C"
    },
    {
        question: "Shortcut key for paste?",
        options: ["Ctrl + V", "Ctrl + P", "Ctrl + B", "Ctrl + A"],
        answer: "Ctrl + V"
    },
    {
        question: "Shortcut key for cut?",
        options: ["Ctrl + X", "Ctrl + C", "Ctrl + K", "Ctrl + Q"],
        answer: "Ctrl + X"
    },
    {
        question: "Shortcut key for undo?",
        options: ["Ctrl + Z", "Ctrl + Y", "Ctrl + U", "Ctrl + H"],
        answer: "Ctrl + Z"
    },
    {
        question: "Shortcut key for redo?",
        options: ["Ctrl + Y", "Ctrl + Z", "Ctrl + R", "Ctrl + G"],
        answer: "Ctrl + Y"
    },
    {
        question: "Which alignment places text in center?",
        options: ["Center", "Left", "Right", "Justify"],
        answer: "Center"
    },
    {
        question: "Shortcut for bold text?",
        options: ["Ctrl + B", "Ctrl + I", "Ctrl + U", "Ctrl + E"],
        answer: "Ctrl + B"
    },
    {
        question: "Shortcut for italic text?",
        options: ["Ctrl + I", "Ctrl + B", "Ctrl + U", "Ctrl + K"],
        answer: "Ctrl + I"
    },
    {
        question: "Shortcut for underline?",
        options: ["Ctrl + U", "Ctrl + I", "Ctrl + B", "Ctrl + L"],
        answer: "Ctrl + U"
    },
    {
        question: "Which feature checks spelling?",
        options: ["Spelling & Grammar", "Translate", "Word Count", "Track Changes"],
        answer: "Spelling & Grammar"
    },
    {
        question: "Shortcut for find?",
        options: ["Ctrl + F", "Ctrl + H", "Ctrl + G", "Ctrl + D"],
        answer: "Ctrl + F"
    },
    {
        question: "Shortcut for replace?",
        options: ["Ctrl + H", "Ctrl + F", "Ctrl + J", "Ctrl + K"],
        answer: "Ctrl + H"
    },
    {
        question: "Which tab contains table option?",
        options: ["Insert", "Home", "Design", "Review"],
        answer: "Insert"
    },
    {
        question: "Which tab contains header and footer?",
        options: ["Insert", "Layout", "References", "Home"],
        answer: "Insert"
    },
    {
        question: "Which view shows print layout?",
        options: ["Print Layout", "Read Mode", "Web Layout", "Outline"],
        answer: "Print Layout"
    },
    {
        question: "Which option counts words?",
        options: ["Word Count", "Track Changes", "Translate", "Zoom"],
        answer: "Word Count"
    },
    {
        question: "Which tab is used for mail merge?",
        options: ["Mailings", "Review", "Insert", "View"],
        answer: "Mailings"
    },
    {
        question: "Which option inserts page numbers?",
        options: ["Insert", "Layout", "Review", "Home"],
        answer: "Insert"
    },
    {
        question: "Which option changes page orientation?",
        options: ["Orientation", "Columns", "Indent", "Zoom"],
        answer: "Orientation"
    },
    {
        question: "Landscape orientation means?",
        options: ["Horizontal page", "Vertical page", "Square page", "Blank page"],
        answer: "Horizontal page"
    },
    {
        question: "Portrait orientation means?",
        options: ["Vertical page", "Horizontal page", "Wide page", "No margins"],
        answer: "Vertical page"
    },
    {
        question: "Which option inserts shapes?",
        options: ["Insert", "Home", "Review", "File"],
        answer: "Insert"
    },
    {
        question: "Which option inserts SmartArt?",
        options: ["Insert", "Layout", "Review", "Design"],
        answer: "Insert"
    },
    {
        question: "Which tab contains themes?",
        options: ["Design", "Review", "View", "Insert"],
        answer: "Design"
    },
    {
        question: "Which option creates columns?",
        options: ["Columns", "Indent", "Spacing", "Wrap Text"],
        answer: "Columns"
    },
    {
        question: "Which tab contains page color?",
        options: ["Design", "Insert", "Layout", "Home"],
        answer: "Design"
    },
    {
        question: "Watermark is available in?",
        options: ["Design", "View", "Review", "Mailings"],
        answer: "Design"
    },
    {
        question: "Which feature records document edits?",
        options: ["Track Changes", "Word Count", "Translate", "Compare"],
        answer: "Track Changes"
    },
    {
        question: "Which tab contains comments?",
        options: ["Review", "Insert", "Home", "File"],
        answer: "Review"
    },
    {
        question: "Which shortcut selects all?",
        options: ["Ctrl + A", "Ctrl + S", "Ctrl + T", "Ctrl + P"],
        answer: "Ctrl + A"
    },
    {
        question: "Which key creates new paragraph?",
        options: ["Enter", "Shift", "Alt", "Esc"],
        answer: "Enter"
    },
    {
        question: "Backspace deletes?",
        options: ["Left character", "Right character", "Word", "Line"],
        answer: "Left character"
    },
    {
        question: "Delete key removes?",
        options: ["Right character", "Left character", "Paragraph", "Page"],
        answer: "Right character"
    },
    {
        question: "Which tab opens backstage view?",
        options: ["File", "Home", "View", "Help"],
        answer: "File"
    },
    {
        question: "Save As is used for?",
        options: ["Save with new name", "Close file", "Print file", "Delete file"],
        answer: "Save with new name"
    },
    {
        question: "Print shortcut?",
        options: ["Ctrl + P", "Ctrl + R", "Ctrl + W", "Ctrl + L"],
        answer: "Ctrl + P"
    },
    {
        question: "Zoom changes?",
        options: ["View size", "Font style", "Margins", "Orientation"],
        answer: "View size"
    },
    {
        question: "Which tab changes document view?",
        options: ["View", "Insert", "Design", "Mailings"],
        answer: "View"
    },
    {
        question: "Ruler helps in?",
        options: ["Alignment", "Printing", "Spelling", "Translation"],
        answer: "Alignment"
    },
    {
        question: "Bullets are used for?",
        options: ["Lists", "Tables", "Margins", "Images"],
        answer: "Lists"
    },
    {
        question: "MS Word belongs to?",
        options: ["Microsoft Office", "Google", "Adobe", "Oracle"],
        answer: "Microsoft Office"
    }
];

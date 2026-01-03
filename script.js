/**
 * =====================================================
 * SCRIPT.JS - PREMIUM CYBERPUNK CORE
 * =====================================================
 */

const CONFIG = {
    colors: {
        primary: '#00f3ff',
        secondary: '#bc13fe',
        bg: '#030014'
    },
    mobileThreshold: 768
};

// Dynamic Mobile Check (for resize handling)
let IS_MOBILE = window.innerWidth <= CONFIG.mobileThreshold;
window.addEventListener('resize', () => {
    IS_MOBILE = window.innerWidth <= CONFIG.mobileThreshold;
});

// =====================================================
// 1. TYPING EFFECT (Hero Section)
// =====================================================
class TypeWriter {
    constructor(elementId, phrases, wait = 3000) {
        this.txtElement = document.getElementById(elementId);
        this.phrases = phrases;
        this.txt = '';
        this.wordIndex = 0;
        this.wait = parseInt(wait, 10);
        this.type();
        this.isDeleting = false;
    }

    type() {
        if (!this.txtElement) return;

        const current = this.wordIndex % this.phrases.length;
        const fullTxt = this.phrases[current];

        if (this.isDeleting) {
            this.txt = fullTxt.substring(0, this.txt.length - 1);
        } else {
            this.txt = fullTxt.substring(0, this.txt.length + 1);
        }

        // Output with blinking cursor
        this.txtElement.innerHTML = `<span class="txt">${this.txt}</span><span class="cursor">|</span>`;

        let typeSpeed = 100;

        if (this.isDeleting) {
            typeSpeed /= 2;
        }

        if (!this.isDeleting && this.txt === fullTxt) {
            typeSpeed = this.wait; // Wait before deleting
            this.isDeleting = true;
        } else if (this.isDeleting && this.txt === '') {
            this.isDeleting = false;
            this.wordIndex++;
            typeSpeed = 500; // Pause before typing next
        }

        setTimeout(() => this.type(), typeSpeed);
    }
}

// =====================================================
// 2. 3D TILT EFFECT (Vanilla JS - No jQuery)
// =====================================================
// =====================================================
// 2. 3D TILT EFFECT (Vanilla JS - No jQuery)
// =====================================================
function initTilt() {
    const cards = document.querySelectorAll('[data-tilt]');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            if (IS_MOBILE) return; // Dynamic check allows enabling if resized to desktop

            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -10; // Max rotation deg
            const rotateY = ((x - centerX) / centerX) * 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            // Always reset on leave, even if mobile (safety)
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        });
    });
}

// =====================================================
// 3. SCROLL REVEAL (Intersection Observer)
// =====================================================
function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// =====================================================
// 4. MATRIX RAIN GEN 2 (Optimized)
// =====================================================
function initMatrix() {
    const canvas = document.getElementById('matrixCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    const chars = '01ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    // Larger font on mobile to reduce draw calls
    const fontSize = IS_MOBILE ? 20 : 14;
    const columns = canvas.width / fontSize;
    const drops = new Array(Math.ceil(columns)).fill(1);

    const draw = () => {
        // More fade on mobile for performance? Or keep same?
        // Let's keep consistent style but fewer columns (handled by fontSize)
        ctx.fillStyle = 'rgba(3, 0, 20, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.font = `${fontSize}px 'Space Mono'`;

        for (let i = 0; i < drops.length; i++) {
            const text = chars[Math.floor(Math.random() * chars.length)];

            // Random colors for premium feel
            const isHead = Math.random() > 0.95;
            ctx.fillStyle = isHead ? '#fff' : CONFIG.colors.primary;

            ctx.fillText(text, i * fontSize, drops[i] * fontSize);

            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    };

    // Lower framerate on mobile if needed, but 50ms is usually okay.
    // We can use requestAnimationFrame for better battery life on mobile
    let lastTime = 0;
    const fpsInterval = 50; // 20fps

    const animate = (time) => {
        requestAnimationFrame(animate);
        const elapsed = time - lastTime;
        if (elapsed > fpsInterval) {
            lastTime = time - (elapsed % fpsInterval);
            draw();
        }
    }
    requestAnimationFrame(animate);
}

// =====================================================
// 5. VIRTUAL TERMINAL LOGIC
// =====================================================
function initTerminal() {
    const cmdInput = document.getElementById('cmdInput');
    const outputContainer = document.getElementById('terminalOutput');

    if (!cmdInput || !outputContainer) return;

    // Secret commands logic
    const SECRET_NAMES = [
        'dongoc', 'đỗ ngọc', 'đỗ thị bích ngọc', 'ngocdo',
        'do ngoc', 'dothibichngoc', 'ngoc do', 'bichngoc', 'bích ngọc',
        'do thi bich ngoc'
    ];

    const OWNER_NAMES = [
        'nguyencuong', 'nguyen cuong', 'cuongnguyen', 'cuong nguyen',
        'nguyễn cường', 'cường nguyễn'
    ];

    // Intense Heart Animation (Optimized batching)
    const heartsAnimation = () => {
        const totalHearts = IS_MOBILE ? 300 : 1000; // 1000 hearts is heavy, scale down for mobile
        const duration = 5000; // 5 seconds total spawning time
        const container = document.body;

        // Spawn hearts in batches to avoid freezing
        const batchSize = 10;
        const intervalTime = duration / (totalHearts / batchSize);

        let spawned = 0;

        const spawnInterval = setInterval(() => {
            if (spawned >= totalHearts) {
                clearInterval(spawnInterval);
                return;
            }

            const fragment = document.createDocumentFragment();
            for (let i = 0; i < batchSize; i++) {
                const heart = document.createElement('div');
                heart.classList.add('floating-heart');
                heart.innerHTML = '❤️';
                heart.style.left = Math.random() * 100 + 'vw';
                // Randomize size heavily
                const size = Math.random() * 3 + 0.5;
                heart.style.fontSize = size + 'rem';

                // Fast float up
                heart.style.animationDuration = (Math.random() * 2 + 3) + 's'; // 3-5s float
                heart.style.zIndex = Math.floor(Math.random() * 10000); // Layering

                fragment.appendChild(heart);

                // Self cleanup
                setTimeout(() => {
                    heart.remove();
                }, 5000);
            }
            container.appendChild(fragment);
            spawned += batchSize;

        }, intervalTime);
    };

    // Simulated Command Responses
    const COMMAND_RESPONSES = {
        'assoc': 'File association not defined in simulation mode.',
        'attrib': 'A  H      C:\\Users\\China00\\simulation.sys',
        'break': 'Extended CTRL+C checking is now ON.',
        'bcdedit': 'The boot configuration data store could not be opened.\nAccess is denied.',
        'cacls': 'NOTE: Cacls is now deprecated, please use Icacls.\n\nC:\\Users\\China00 NT AUTHORITY\\SYSTEM:(OI)(CI)F',
        'call': 'Call requires a label or batch file.',
        'cd': 'C:\\Users\\China00',
        'chcp': 'Active code page: 437',
        'chdir': 'C:\\Users\\China00',
        'chkdsk': 'The type of the file system is NTFS.\nVolume label is CyberDeck.\n\nWARNING!  F parameter not specified.\nRunning CHKDSK in read-only mode.\n\nStage 1: Examining basic file system structure...\n  2560 file records processed.\nFile verification completed.',
        'chkntfs': 'The type of the file system is NTFS.\nC: is not dirty.',
        'cmd': 'Microsoft Windows [Version 10.0.19045.3693]\n(c) Microsoft Corporation. All rights reserved.',
        'color': 'Console color check: OK.',
        'comp': 'CompareNo files to compare.',
        'compact': 'Listing of files in C:\\Users\\China00\n\nNew files added to this directory will not be compressed.',
        'convert': 'Convert cannot run because the volume is in use by another process.',
        'copy': '0 file(s) copied.',
        'date': () => `The current date is: ${new Date().toLocaleDateString()}`,
        'del': 'Could not find C:\\Users\\China00\\*',
        'diskpart': 'Microsoft DiskPart version 10.0.19045.1\n\nDISKPART> exit',
        'doskey': 'Macros loaded.',
        'driverquery': 'Module Name  Display Name           Driver Type   Link Date\n============ ====================== ============= ======================\nAbiosdsk     Abiosdsk               Kernel        12/31/2025 12:00:00 AM',
        'echo': 'ECHO is on.',
        'endlocal': 'Environment localization ended.',
        'erase': 'Could not find C:\\Users\\China00\\*',
        'exit': 'Closing simulation...',
        'fc': 'FC: API_KERNEL32.DLL not found.',
        'find': 'FIND: Parameter format not correct',
        'findstr': 'FINDSTR: Bad command line',
        'for': 'FOR syntax error.',
        'format': 'Access Denied. Simulation protection enabled.',
        'fsutil': 'FSUTIL needs elevation.',
        'ftype': 'txtfile=%SystemRoot%\\system32\\NOTEPAD.EXE %1',
        'goto': 'Label not found.',
        'gpresult': 'INFO: The user "China00" does not have RSOP data.',
        'graftabl': 'Previous Code Page: 437',
        'icacls': 'Invalid parameter "C:\\Users\\China00"',
        'if': 'The syntax of the command is incorrect.',
        'label': 'Volume in drive C is CyberDeck',
        'md': 'A subdirectory or file already exists.',
        'mkdir': 'A subdirectory or file already exists.',
        'mklink': 'You do not have sufficient privilege to perform this operation.',
        'mode': 'Status for device CON:\n----------------------\n    Lines:          300\n    Columns:        120\n    Keyboard rate:  31\n    Keyboard delay: 1\n    Code page:      437',
        'more': 'Cannot access file.',
        'move': '0 file(s) moved.',
        'openfiles': 'INFO: The system global flag "maintain objects list" is currently disabled.',
        'path': 'PATH=C:\\Windows\\system32;C:\\Windows;C:\\System\\Bin',
        'pause': 'Press any key to continue . . .',
        'popd': 'Popd stack empty.',
        'print': 'Unable to initialize device PRN',
        'prompt': 'PROMPT set to $P$G',
        'pushd': 'C:\\Users\\China00',
        'rd': 'The system cannot find the file specified.',
        'recover': 'Access Denied.',
        'rem': '',
        'ren': 'Syntaxt error.',
        'rename': 'Syntaxt error.',
        'replace': 'Access Denied.',
        'rmdir': 'The directory is not empty.',
        'robocopy': '------------------------------------------------------------------------------\n  ROBOCOPY     ::     Robust File Copy for Windows                              \n------------------------------------------------------------------------------',
        'set': 'ALLUSERSPROFILE=C:\\ProgramData\nAPPDATA=C:\\Users\\China00\\AppData\\Roaming\nCOMPUTERNAME=CYBERDECK-01\nOS=Windows_NT',
        'setlocal': 'Environment localization started.',
        'sc': 'DESCRIPTION:\n        SC is a command line program used for communicating with the\n        NT Service Controller and services.',
        'schtasks': 'ERROR: Invalid syntax.',
        'shift': 'Invalid parameter.',
        'shutdown': 'System shutdown initiated... just kidding, it\'s a simulation.',
        'sort': 'Input object required.',
        'start': 'Starting new process...',
        'subst': 'No drives substituted.',
        'systeminfo': 'Host Name:                 CYBERDECK-01\nOS Name:                   Microsoft Windows 10 Pro\nOS Version:                10.0.19045 N/A Build 19045\nSystem Manufacturer:       Cyber Industries\nSystem Type:               x64-based PC',
        'tasklist': 'Image Name                     PID Session Name        Session#    Mem Usage\n========================= ======== ================ =========== ============\nSystem Idle Process              0 Services                   0          8 K\nSystem                           4 Services                   0      2,300 K',
        'taskkill': 'ERROR: Invalid syntax. Default option is not allowed.',
        'time': () => `The current time is: ${new Date().toLocaleTimeString()}`,
        'title': 'Window title updated.',
        'tree': 'Folder PATH listing\nVolume serial number is A071-2CD\nC:.\n├───About\n├───Connect\n├───Projects\n└───Skills',
        'type': 'The system cannot find the file specified.',
        'ver': 'Microsoft Windows [Version 10.0.19045.3693]',
        'verify': 'VERIFY is off.',
        'vol': ' Volume in drive C has no label.\n Volume Serial Number is A071-2CD',
        'xcopy': '0 File(s) copied',
        'wmic': 'wmic:root\\cli>',
        'ipconfig': 'Windows IP Configuration\n\nEthernet adapter Ethernet:\n\n   Connection-specific DNS Suffix  . : cyber.local\n   IPv4 Address. . . . . . . . . . . : 192.168.1.1337\n   Subnet Mask . . . . . . . . . . . : 255.255.255.0\n   Default Gateway . . . . . . . . . : 192.168.1.1'
    };

    // Full Windows Help List
    const HELP_TEXT = `For more information on a specific command, type HELP command-name
ASSOC          Displays or modifies file extension associations.
ATTRIB         Displays or changes file attributes.
BREAK          Sets or clears extended CTRL+C checking.
BCDEDIT        Sets properties in boot database to control boot loading.
CACLS          Displays or modifies access control lists (ACLs) of files.
CALL           Calls one batch program from another.
CD             Displays the name of or changes the current directory.
CHCP           Displays or sets the active code page number.
CHDIR          Displays the name of or changes the current directory.
CHKDSK         Checks a disk and displays a status report.
CHKNTFS        Displays or modifies the checking of disk at boot time.
CLS            Clears the screen.
CMD            Starts a new instance of the Windows command interpreter.
COLOR          Sets the default console foreground and background colors.
COMP           Compares the contents of two files or sets of files.
COMPACT        Displays or alters the compression of files on NTFS partitions.
CONVERT        Converts FAT volumes to NTFS.  You cannot convert the current drive.
COPY           Copies one or more files to another location.
DATE           Displays or sets the date.
DEL            Deletes one or more files.
DIR            Displays a list of files and subdirectories in a directory.
DISKPART       Displays or configures Disk Partition properties.
DOSKEY         Edits command lines, recalls Windows commands, and creates macros.
DRIVERQUERY    Displays current device driver status and properties.
ECHO           Displays messages, or turns command echoing on or off.
ENDLOCAL       Ends localization of environment changes in a batch file.
ERASE          Deletes one or more files.
EXIT           Quits the CMD.EXE program (command interpreter).
FC             Compares two files or sets of files, and displays the differences between them.
FIND           Searches for a text string in a file or files.
FINDSTR        Searches for strings in files.
FOR            Runs a specified command for each file in a set of files.
FORMAT         Formats a disk for use with Windows.
FSUTIL         Displays or configures the file system properties.
FTYPE          Displays or modifies file types used in file extension associations.
GOTO           Directs the Windows command interpreter to a labeled line in a batch program.
GPRESULT       Displays Group Policy information for machine or user.
GRAFTABL       Enables Windows to display an extended character set in graphics mode.
HELP           Provides Help information for Windows commands.
ICACLS         Display, modify, backup, or restore ACLs for files and directories.
IF             Performs conditional processing in batch programs.
INFO           Displays detailed hacker-style system information and telemetry.
LABEL          Creates, changes, or deletes the volume label of a disk.
MD             Creates a directory.
MKDIR          Creates a directory.
MKLINK         Creates Symbolic Links and Hard Links
MODE           Configures a system device.
MORE           Displays output one screen at a time.
MOVE           Moves one or more files from one directory to another directory.
OPENFILES      Displays files opened by remote users for a file share.
PATH           Displays or sets a search path for executable files.
PAUSE          Suspends processing of a batch file and displays a message.
POPD           Restores the previous value of the current directory saved by PUSHD.
PRINT          Prints a text file.
PROMPT         Changes the Windows command prompt.
PUSHD          Saves the current directory then changes it.
RD             Removes a directory.
RECOVER        Recovers readable information from a bad or defective disk.
REM            Records comments (remarks) in batch files or CONFIG.SYS.
REN            Renames a file or files.
RENAME         Renames a file or files.
REPLACE        Replaces files.
RMDIR          Removes a directory.
ROBOCOPY       Advanced utility to copy files and directory trees
SCAN           Initiates a deep system scan (Alias for INFO).
SET            Displays, sets, or removes Windows environment variables.
SETLOCAL       Begins localization of environment changes in a batch file.
SC             Displays or configures services (background processes).
SCHTASKS       Schedules commands and programs to run on a computer.
SHIFT          Shifts the position of replaceable parameters in batch files.
SHUTDOWN       Allows proper local or remote shutdown of machine.
SORT           Sorts input.
START          Starts a separate window to run a specified program or command.
SUBST          Associates a path with a drive letter.
SYSTEMINFO     Displays machine specific properties and configuration.
TASKLIST       Displays all currently running tasks including services.
TASKKILL       Kill or stop a running process or application.
TIME           Displays or sets the system time.
TITLE          Sets the window title for a CMD.EXE session.
TREE           Graphically displays the directory structure of a drive or path.
TYPE           Displays the contents of a text file.
VER            Displays the Windows version.
VERIFY         Tells Windows whether to verify that your files are written correctly to a disk.
VOL            Displays a disk volume label and serial number.
XCOPY          Copies files and directory trees.
WMIC           Displays WMI information inside interactive command shell.

For more information on tools see the command-line reference in the online help.
`;

    // Hacker Info Animation
    const runHackerInfo = () => {
        const lines = [
            { text: "Initializing secure connection protocol...", delay: 200 },
            { text: "Resolving proxy chain...", delay: 400 },
            { text: " > Node 1: 192.168.0.13 [SECURE]", delay: 600, color: '#27c93f' },
            { text: " > Node 2: 181.181.0.132 [SECURE]", delay: 600, color: '#27c93f' },
            { text: " > Node 3: 10.0.0.254 [ENCRYPTED]", delay: 800, color: '#27c93f' },
            { text: " > Node 4: 172.16.42.99 [HIDDEN]", delay: 1000, color: '#ffbd2e' },
            { text: " > Node 5: 10.0.0.126 [SECURE]", delay: 600, color: '#27c93f' },
            { text: " > Node 6: 186.168.0.1 [SECURE]", delay: 600, color: '#27c93f' },
            { text: " > Node 7: 122.109.0.1 [SECURE]", delay: 600, color: '#27c93f' },
            { text: " > Node 8: 180.161.0.14 [SECURE]", delay: 600, color: '#27c93f' },
            { text: " > Node 9: 172.128.0.6 [SECURE]", delay: 600, color: '#27c93f' },
            { text: " > Node 10: 152.148.1.3 [SECURE]", delay: 600, color: '#27c93f' },
            { text: "Handshake complete. Establishing encrypted tunnel...", delay: 1400 },
            { text: "Fetching system telemetry...", delay: 1800 },
            { text: "----------------------------------------", delay: 2000 },
            { text: " SYSTEM STATUS:   <span style='color:#27c93f'>ONLINE</span>", delay: 2100, html: true },
            { text: " SECURITY LEVEL:  <span style='color:#ff5f56'>CRITICAL</span>", delay: 2200, html: true },
            { text: " UPTIME:          99.999%", delay: 2300 },
            { text: " CPU LOAD:        12% (NOMINAL)", delay: 2400 },
            { text: " MEMORY:          16TB / 64TB", delay: 2500 },
            { text: " NETWORK:         <span style='color:#8e44ad'>GIGABIT FIBER</span>", delay: 2600, html: true },
            { text: " LOCATION:        <span style='color:#3498db'>UNKNOWN origin</span>", delay: 2700, html: true },
            { text: "----------------------------------------", delay: 2800 },
            { text: "User 'China00' authentication recognized.", delay: 3000 },
            { text: "Welcome back, Administrator.", delay: 3200, color: '#bc13fe' }
        ];

        let baseDelay = 0;

        lines.forEach(line => {
            setTimeout(() => {
                const respLine = document.createElement('div');
                respLine.className = 'cmd-output-line';
                if (line.html) {
                    respLine.innerHTML = line.text;
                } else {
                    respLine.textContent = line.text;
                }
                if (line.color) respLine.style.color = line.color;

                outputContainer.insertBefore(respLine, cmdInput.parentElement);
                outputContainer.scrollTop = outputContainer.scrollHeight;
            }, line.delay);
        });
    };

    const processCommand = (cmd) => {
        const rawCmd = cmd.trim();
        const lowerCmd = rawCmd.toLowerCase();

        const historyLine = document.createElement('div');
        historyLine.className = 'cmd-output-line';
        historyLine.textContent = `C:\\Users\\China00> ${rawCmd}`;
        outputContainer.insertBefore(historyLine, cmdInput.parentElement);

        let response = '';

        if (lowerCmd === 'cls' || lowerCmd === 'clear') {
            const lines = outputContainer.querySelectorAll('.cmd-output-line');
            lines.forEach(line => line.remove());
            return;
        }

        // Check for Secret Commands
        if (SECRET_NAMES.includes(lowerCmd)) {
            response = "\n   I LOVE YOU ❤️❤️❤️\n";
            heartsAnimation();
        } else if (OWNER_NAMES.includes(lowerCmd)) {
            response = "\n   Nguyen Cuong love Đỗ Thị Bích Ngọc ❤️❤️❤️\n";
            heartsAnimation();
        }
        // Check for Hacker Info
        else if (['info', 'status', 'scan', 'hack'].includes(lowerCmd)) {
            runHackerInfo();
            return; // Return early as runHackerInfo handles output asynchronously
        }
        // Check for HELP
        else if (lowerCmd === 'help') {
            response = HELP_TEXT;
        }
        // Check for LS/DIR
        else if (lowerCmd === 'ls' || lowerCmd === 'dir') {
            response = ` Volume in drive C has no label.
 Volume Serial Number is A071-2CD
 
 Directory of C:\\Users\\China00

01/03/2026  05:00 PM    <DIR>          .
01/03/2026  05:00 PM    <DIR>          ..
01/03/2026  05:00 PM    <DIR>          About
01/03/2026  05:00 PM    <DIR>          Skills
01/03/2026  05:00 PM    <DIR>          Connect
01/03/2026  05:00 PM             8,852 index.html
               1 File(s)          8,852 bytes
               5 Dir(s)  999,999,999,999 bytes free`;
        }
        // Check for Standard Commands
        else if (COMMAND_RESPONSES[lowerCmd]) {
            const reply = COMMAND_RESPONSES[lowerCmd];
            response = typeof reply === 'function' ? reply() : reply;
        }
        // Check if command starts with a known command (for arguments)
        else {
            const baseCmd = lowerCmd.split(' ')[0];
            if (COMMAND_RESPONSES[baseCmd]) {
                const reply = COMMAND_RESPONSES[baseCmd];
                response = typeof reply === 'function' ? reply() : reply;
            } else if (rawCmd !== '') {
                response = `'${rawCmd}' is not recognized as an internal or external command,\noperable program or batch file.`;
            }
        }

        if (response) {
            const respLine = document.createElement('div');
            respLine.className = 'cmd-output-line';
            respLine.innerText = response;
            outputContainer.insertBefore(respLine, cmdInput.parentElement);
        }

        outputContainer.scrollTop = outputContainer.scrollHeight;
    };

    cmdInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            processCommand(cmdInput.value);
            cmdInput.value = '';
        }
    });

    // Auto-focus input when clicking terminal
    const termWindow = document.querySelector('.terminal-window');
    termWindow.addEventListener('click', () => {
        cmdInput.focus();
    });
}

// =====================================================
// 6. MAIN INIT
// =====================================================
document.addEventListener('DOMContentLoaded', () => {
    // 1. Init Typing
    new TypeWriter('typing-text', ['Full Stack Developer', 'Cyber Security Enthusiast', 'UI/UX Designer', 'Automation Expert'], 2000);

    // 2. Init Tilt
    initTilt();

    // 3. Init Scroll Reveal
    initScrollReveal();

    // 4. Init Backgrounds
    initMatrix();

    // 5. Init Terminal
    initTerminal();

    // 6. Mobile Menu
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.getElementById('navLinks');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });

        // Close menu when clicking a link (Mobile UX)
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= CONFIG.mobileThreshold) {
                    navLinks.classList.remove('active');
                    const icon = menuToggle.querySelector('i');
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            });
        });
    }
});
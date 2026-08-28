const monitorVOffset = 2700

registerShortcut("Resize To Third H", "Resize To Third H", "Alt+1", function () {
    resizeCurrenWindow({ width: 1280 });
});

registerShortcut("Resize To 2 Thirds H", "Resize To 2 Thirds H", "Alt+2", function () {
    resizeCurrenWindow({ width: 2560 });
});

registerShortcut("Resize To Full Width", "Resize To Full Width", "Alt+3", function () {
    resizeCurrenWindow({ width: 3840 });
});

registerShortcut("Resize To Third V", "Resize To Third V", "Alt+4", function () {
    resizeCurrenWindow({ height: 720 });
});

registerShortcut("Resize To Duration Timer", "Resize To Duration Timer", "Alt+5", function () {
    resizeCurrenWindow({ height: 88, width: 480, x: 1680, y: -1668 });
});

registerShortcut("Resize To 2 Thirds V", "Resize To 2 Thirds V", "Alt+r", function () {
    resizeCurrenWindow({ height: 1440 });
});

registerShortcut("Resize To Full Height", "Resize To Full Height", "Alt+f", function () {
    resizeCurrenWindow({ height: 2160 });
});

registerShortcut("Move to position 1", "Move to position 1", "Alt+q", function () {
    resizeCurrenWindow({ x: 0, y: 0 });
});

registerShortcut("Move to position 2", "Move to position 2", "Alt+w", function () {
    resizeCurrenWindow({ x: 1280, y: 0 });
});

registerShortcut("Move to position 3", "Move to position 3", "Alt+e", function () {
    resizeCurrenWindow({ x: 2560, y: 0 });
});

registerShortcut("Move to position 4", "Move to position 4", "Alt+a", function () {
    resizeCurrenWindow({ x: 0, y: 720 });
});

registerShortcut("Move to position 5", "Move to position 5", "Alt+s", function () {
    resizeCurrenWindow({ x: 1280, y: 720 });
});

registerShortcut("Move to position 6", "Move to position 6", "Alt+d", function () {
    resizeCurrenWindow({ x: 2560, y: 720 });
});

registerShortcut("Move to position 7", "Move to position 7", "Alt+z", function () {
    resizeCurrenWindow({ x: 0, y: 1440 });
});

registerShortcut("Move to position 8", "Move to position 8", "Alt+x", function () {
    resizeCurrenWindow({ x: 1280, y: 1440 });
});

registerShortcut("Move to position 9", "Move to position 9", "Alt+c", function () {
    resizeCurrenWindow({ x: 2560, y: 1440 });
});


registerShortcut("Focus on Brave", "Focus on Brave", "Meta+B", function () {
    focusWindow("brave-browser");
});

registerShortcut("Focus on Terminal", "Focus on Terminal", "Meta+T", function () {
    focusWindow("konsole");
});

registerShortcut("Focus on Code", "Focus on Code", "Meta+C", function () {
    focusWindow("code");
});

registerShortcut("Focus on ChatGPT", "Focus on ChatGPT", "Meta+A", function () {
    focusWindow("chatgpt desktop");
});

registerShortcut("Focus on Dolphin", "Focus on Dolphin", "Meta+R", function () {
    focusWindow("dolphin");
});

registerShortcut("Focus on Settings", "Focus on Settings", "Meta+S", function () {
    focusWindow("systemsettings");
});

registerShortcut("Focus on Discord", "Focus on Discord", "Meta+D", function () {
    focusWindow("discord");
});

registerShortcut("Focus on WhatsApp", "Focus on WhatsApp", "Meta+W", function () {
    focusWindow("whatsapp-desktop-linux");
});

registerShortcut("Focus on SmartGit", "Focus on SmartGit", "Meta+G", function () {
    focusWindow("smartgit");
});

registerShortcut("Focus on Firefox", "Focus on Firefox", "Meta+F", function () {
    focusWindow("navigator");
});

registerShortcut("Focus on OBS", "Focus on OBS", "Meta+Q", function () {
    focusWindow("obs");
});

function returnWindows(windowName = "") {
    const clients = workspace.clientList();
    for (var i = 0; i < clients.length; i++) {
        const window = clients[i];
        print(JSON.stringify(window.resourceName));
    }

    const matchedWindows = [];

    for (var i = 0; i < clients.length; i++) {
        const window = clients[i];
        if (window.resourceName == windowName) {
            matchedWindows.push(window)
        }
    }

    let targetWindow = undefined;

    for (var i = 0; i < matchedWindows.length; i++) {
        const asdf = matchedWindows[i];
        print(JSON.stringify(asdf.stackingOrder));
        if (!targetWindow || asdf.stackingOrder > targetWindow.stackingOrder) {
            targetWindow = asdf
        }
    }

    return targetWindow;
}

function focusWindow(windowName = "") {
    const targetWindow = returnWindows(windowName);

    if (targetWindow) {
        workspace.activeClient = targetWindow;
        workspace.raiseWindow(targetWindow);
    }

}

function resizeCurrenWindow(options = {}) {
    console.log("resizeCurrentWindow ", JSON.stringify(options))
    var window = workspace.activeClient;
    let existingGeometry = Object.assign({}, window.frameGeometry)

    if (options.width !== undefined) existingGeometry.width = options.width;
    if (options.height !== undefined) existingGeometry.height = options.height;
    if (options.x !== undefined) existingGeometry.x = options.x;
    if (options.y !== undefined) existingGeometry.y = options.y + monitorVOffset;

    window.frameGeometry = existingGeometry
}

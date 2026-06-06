const { app, BrowserWindow } = require("electron");

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800
  });

  win.loadURL("https://www.2aclassweb.com");
}

app.whenReady().then(createWindow);
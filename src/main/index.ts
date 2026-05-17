import { app, BrowserWindow, ipcMain } from 'electron';
import * as path from 'path';
import { hashFile } from './services/hash';
import { anchorToBlockchain } from './services/blockchain';
import { verifyProof } from './services/verify';
import { Database } from './services/database';

let mainWindow: BrowserWindow | null = null;
const db = new Database();

function createWindow(): void {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    }
  });

  if (process.env.NODE_ENV === 'development') {
    mainWindow.loadURL('http://localhost:5173');
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'));
  }
}

app.whenReady().then(() => {
  createWindow();
  db.initialize();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// IPC Handlers
ipcMain.handle('hash-file', async (_, filePath: string) => {
  return await hashFile(filePath);
});

ipcMain.handle('anchor-blockchain', async (_, data: any) => {
  return await anchorToBlockchain(data);
});

ipcMain.handle('verify-proof', async (_, data: any) => {
  return await verifyProof(data);
});

ipcMain.handle('get-history', async () => {
  return db.getAllRecords();
});

ipcMain.handle('save-record', async (_, record: any) => {
  return db.saveRecord(record);
});

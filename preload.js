const{contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('api',{state:p=>ipcRenderer.send('state',p),onToggle:f=>ipcRenderer.on('toggle',()=>f())});

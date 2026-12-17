const{app,BrowserWindow,Tray,Menu,nativeImage,ipcMain}=require('electron');
const path=require('path');
let win,tray,playing=false,quitting=false;
const show=()=>{win.show();win.focus()};
const menu=()=>Menu.buildFromTemplate([
  {label:'Show Resonance',click:show},
  {label:playing?'Stop':'Play',click:()=>win.webContents.send('toggle')},
  {type:'separator'},
  {label:'Quit',click:()=>{quitting=true;app.quit()}}]);
if(!app.requestSingleInstanceLock())app.quit();
app.on('second-instance',()=>win&&show());
app.whenReady().then(()=>{
  const icon=nativeImage.createFromPath(path.join(__dirname,'icon.png'));
  win=new BrowserWindow({
    width:1180,height:760,minWidth:900,minHeight:620,title:'Resonance',icon,
    autoHideMenuBar:true,backgroundMaterial:'mica',backgroundColor:'#00000000',
    titleBarStyle:'hidden',titleBarOverlay:{color:'#00000000',symbolColor:'#e6e9f8',height:32},
    webPreferences:{preload:path.join(__dirname,'preload.js'),backgroundThrottling:false}});
  win.loadFile('index.html');
  // closing hides to the tray so tones and ambience keep playing; quit from the tray menu
  win.on('close',e=>{if(!quitting){e.preventDefault();win.hide()}});
  tray=new Tray(icon.resize({width:32,height:32}));
  tray.setToolTip('Resonance');tray.setContextMenu(menu());tray.on('click',show);
  ipcMain.on('state',(_,p)=>{playing=p;tray.setToolTip(p?'Resonance (playing)':'Resonance');tray.setContextMenu(menu())});
});

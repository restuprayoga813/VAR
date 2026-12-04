const {app,BrowserWindow,screen}=require('electron');
const path=require('path');
function create(){
  const w=new BrowserWindow({
    width:1280,height:820,backgroundColor:'#10171f',title:'VAR Merpati Balap',
    icon:path.join(__dirname,'build','icon.png'),
    webPreferences:{contextIsolation:true,nodeIntegration:false,autoplayPolicy:'no-user-gesture-required'}
  });
  w.setMenuBarVisibility(false);
  w.loadFile('index.html');
  // Layar penonton: otomatis ke monitor kedua (layar penuh) bila ada
  w.webContents.setWindowOpenHandler(()=>{
    const primary=screen.getPrimaryDisplay();
    const ext=screen.getAllDisplays().find(d=>d.id!==primary.id);
    const b=(ext||primary).bounds;
    return {action:'allow',overrideBrowserWindowOptions:{
      x:b.x,y:b.y,width:ext?b.width:1280,height:ext?b.height:720,
      fullscreen:!!ext,autoHideMenuBar:true,backgroundColor:'#000000',title:'Layar Penonton'}};
  });
}
app.whenReady().then(()=>{create();app.on('activate',()=>{if(!BrowserWindow.getAllWindows().length)create()})});
app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit()});

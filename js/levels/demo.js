// 示範關卡：展示本模板的所有資料驅動能力。
// 新遊戲的關卡照這個 schema 寫即可（完整欄位說明見 CLAUDE.md）。
export const DEMO = {
  id: 'demo',
  name: '示範關卡：引擎功能導覽',
  next: null,          // 有下一章就填章節 id
  exitNeeds: null,     // 出口需要的鑰匙 id（null=直接可離開）
  exitHint: '',
  spawn: { x: 3, z: 3, yaw: Math.PI }, // yaw=0 面向 -z
  lockNames: { keycard: '示範鑰匙卡' },
  story: [
    '這是 3D 遊戲模板的示範關卡。\n\n它展示：房間與門、上鎖與鑰匙、道具拾取、敵人 AI、文件閱讀、事件觸發、打字機存檔、小地圖。\n\n（開場文字卡就是現在這個畫面——逐字顯示、點擊翻頁、Esc 跳過）',
    '接下來你會進入展示大廳。\n\n提示：走廊有一隻示範敵人；庫房的門需要先找到鑰匙卡。\n\n走到最深處的出口門即可結束示範。',
  ],
  endingText: '示範結束。這套引擎已經通過一款完整三章遊戲的實戰驗證——現在輪到你的新遊戲了。',
  objective: '探索展示區，找到鑰匙卡，抵達出口',
  rooms: [
    { id: 'hall', name: '展示大廳', x: 0, z: 0, w: 10, d: 8, h: 3.6, floor: 'wood', walls: 'wallpaper',
      light: { x: 5, y: 3.2, z: 4, color: 0xffe0b0, intensity: 32 } },
    { id: 'corridor', name: '走廊', x: 10, z: 2.5, w: 8, d: 3, h: 2.8, floor: 'carpet', walls: 'plaster',
      light: { x: 14, y: 2.4, z: 4, color: 0xc09060, intensity: 20, flicker: true } }, // flicker 示範
    { id: 'lab', name: '器材室', x: 18, z: 0, w: 7, d: 8, h: 3.2, floor: 'tile', walls: 'metal',
      light: { x: 21.5, y: 2.8, z: 4, color: 0x9fc4ff, intensity: 28 } },
    { id: 'storeroom', name: '上鎖庫房', x: 18, z: 8, w: 7, d: 5, h: 3, floor: 'metal', walls: 'metal',
      light: { x: 21.5, y: 2.6, z: 10.5, color: 0x88aa88, intensity: 18, flicker: true } },
  ],
  doors: [
    { id: 'd-hall-corr', from: 'hall', to: 'corridor', axis: 'z', at: [10, 4], width: 1.3, height: 2.2, lock: null },
    { id: 'd-corr-lab', from: 'corridor', to: 'lab', axis: 'z', at: [18, 4], width: 1.3, height: 2.2, lock: null },
    { id: 'd-lab-store', from: 'lab', to: 'storeroom', axis: 'x', at: [21.5, 8], width: 1.2, height: 2.1, lock: 'keycard' }, // 鑰匙門示範
    { id: 'd-exit', from: 'storeroom', to: null, axis: 'x', at: [21.5, 13], width: 1.4, height: 2.3, lock: 'chapterExit' }, // 章末出口
  ],
  props: [
    { room: 'hall', type: 'table', x: 5, z: 2, solid: 0.5 },
    { room: 'hall', type: 'shelf', x: 0.35, z: 4, rot: -Math.PI / 2, solid: 0.28 },
    { room: 'hall', type: 'chair_fallen', x: 7, z: 5.5, rot: 0.8 },
    { room: 'hall', type: 'papers', x: 5.3, z: 3 },
    { room: 'corridor', type: 'blood', x: 14, z: 4 },
    { room: 'lab', type: 'barrel', x: 19, z: 1, solid: 0.35 },
    { room: 'lab', type: 'barrel', x: 19.9, z: 1.3, solid: 0.35 },
    { room: 'lab', type: 'crate', x: 23.5, z: 6.5, solid: 0.4 },
    { room: 'lab', type: 'pipe', x: 21.5, z: 0.6, len: 6, y: 2.9 },
    { room: 'storeroom', type: 'crate', x: 19, z: 11.5, solid: 0.4 },
    { room: 'storeroom', type: 'bodybag', x: 23, z: 9.5, rot: 0.4 },
  ],
  documents: [
    {
      id: 'doc-guide', title: '模板使用說明（遊戲內文件示範）', x: 5, z: 2.2,
      text: '文件系統示範：\n\n・documents 陣列定義文件位置與內文\n・grantsKey 欄位可讓「讀文件」授予鑰匙（密碼謎題）\n・已讀文件計入通關評價\n\n器材室的桌上有把手槍，庫房鑰匙卡在它旁邊。',
    },
  ],
  npcs: [], // NPC 對話示範見殭屍世界 chapter1 的 xinyi
  triggers: [
    { id: 't-corr', room: 'corridor', text: '事件觸發器示範：進入走廊（一次性提示＋音效＋可選 alert/shake）', sound: 'groan' },
  ],
  entities: {
    pickups: [
      { id: 'p-gun', item: 'handgun_weapon', count: 1, x: 21, z: 3 },
      { id: 'p-ammo', item: 'handgun_ammo', count: 15, x: 21.8, z: 3.2 },
      { id: 'p-key', item: 'keycard', count: 1, x: 22.5, z: 2.8 },
      { id: 'p-herb', item: 'green_herb', count: 1, x: 2, z: 6.5 },
    ],
    enemies: [
      { id: 'e-walker', type: 'zombie', x: 15, z: 4 },  // 七種 AI 原型任選：zombie/dog/hunter/lurker/spider/creeper/bloater/prime
      { id: 'e-dog', type: 'dog', x: 21, z: 6 },
    ],
    typewriters: [{ id: 'tw-hall', x: 0.8, z: 0.8 }],
  },
  start: { weapons: [], items: [] }, // 開局裝備（小刀/武士刀由 Arsenal 預設持有）
};

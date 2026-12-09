/* 拾光 共用程式：每個頁面只執行自己有的區塊 */
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const PAGE=document.body.dataset.page||'home';
let lenis=null,drawT=()=>{},swOn=false,gq=null,gStart=0;
const C={w:'#fff3c4',r:'#ff6a5c',g:'#79efa6',y:'#ffd35a'};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* seq: [光色,秒] 交替；光色 0 = 暗 */
const T=[
{n:'淡水燈塔',tag:'臺灣本島唯一位於河口的燈塔',img:['n0','0_0','0_1','0_2'],q:'退下高台，它將雙足浸入河海交會的泥沙，在日落的餘暉裡，用最貼近水面的光芒，指引遊子駛進平穩的港灣。',t:'前身為 1796 年居民募款興建的「望高樓」，是臺灣本島燈塔歷史的開端；1888 年由海關改建鐵塔，1969 年遷建至現址並改為白色方形鋼架塔。\n臺灣本島唯一位於河口的燈塔，無看守人。主燈之下 2 公尺另設白紅綠等相光導燈，白色光弧指示進入淡水港的航道。',addr:'新北市淡水區中正路一段87巷',yr:'1969 遷建現塔（前身 1796）',no:'10640',code:'LFl.8s',zh:'長閃光 8 秒',seq:[['w',2],[0,6]],h:'35.2',r:'16.6*',st:'白色方形構架鐵塔；32.7 m',pos:'25°10′37.6″N 121°25′13.6″E',cd:'28,000'},
{n:'富貴角燈塔',tag:'本島最北端・首設霧號',img:['n1','1_0'],q:'浪從極北的礁岸退去，黑白條紋仍在風裡站成一枚刻度，替整座北海岸數著夜裡的潮聲。',t:'富貴角位於臺灣本島最北端，現存八角形鋼筋混凝土塔身外塗黑白相間橫紋。\n燈表記載設有電霧號：頻率 300 赫，每 30 秒鳴 3 秒、靜 27 秒，音程約 3 浬，守著北海岸多暗礁的海面。',addr:'新北市石門區富基里（經富基漁港進入）',yr:'現塔 1962・初設 1897',no:'10570',code:'Fl(2)15s',zh:'聯閃光(2) 15 秒',seq:[['w',1],[0,1],['w',1],[0,12]],proj:1,fog:'https://www.facebook.com/share/v/1DejhkUT79/',h:'31.4',r:'26.8*',st:'黑白相間橫紋八角形鋼筋混凝土塔；14.3 m',pos:'25°17′53.6″N 121°32′11.7″E',cd:'1,500,000'},
{n:'野柳燈桿',tag:'燭臺造型・全臺最美燈塔',img:['n2','2_0','2_1'],q:'岬角盡頭沒有塔身，只有一支細長的燭，把海風剪成光的形狀。',t:'野柳燈桿建於 1967 年，立在野柳地質公園第三區龜頭山的最高處。附近海域暗礁危岩密布，它位在富貴角與基隆兩座燈塔的照射範圍之間，補足兩者之間的空隙，加強基隆港的導航。\n造型取自野柳的「燭台石」：白色圓盤托著細長燈身，頂端是紅色火炬，圓盤下方還設有供遊客休憩的桌椅，素有「全臺最美燈塔」之稱。燈桿無人看守，需步行約 1.5 公里進入園區，開放時間依野柳地質公園營運時間。',addr:'新北市萬里區野柳地質公園第三區',yr:'1967',no:'—',code:'LFl.10s',zh:'白長閃光 10 秒',seq:[['w',3],[0,7]],h:'99.0',r:'16.6',st:'白色混凝土圓柱架於支腳上；11.3 m',pos:'25°12.825′N 121°41.853′E',cd:'28,000',src:'燈質依交通部航港局燈塔資訊（燈表第十版未以此名列載）'},
{n:'球子山燈塔',tag:'第一座國人自行設計',img:['n3','3_0'],q:'它在山頂安靜了好些年，卻從未忘記港口的方向，只是把光折進了風裡。',t:'1956 年啟用，位於基隆港西岸球子山頂，是第一座由國人自行設計與施工的燈塔。\n它與基隆燈塔連成一線引導船隻入港；後因航道改善停止發光，燈表記為「熄」。2018 年修復並漆回原本的白色。',addr:'基隆市中山區中山三路103巷底',yr:'1956（停止發光）',no:'11370',code:'exting',zh:'熄（停止發光）',seq:[['w',3],[0,2]],hist:1,note:'球子山燈塔已熄燈；此為停止發光前的燈質：白頓光，每 5 秒亮 3 秒、暗 2 秒。',h:'122.2',r:'—',st:'白色四方形鋼筋混凝土塔；11.9 m',pos:'25°08′46.5″N 121°44′38.1″E'},
{n:'基隆燈塔',tag:'用摩斯電碼說話的港口燈塔',img:['n4','4_0','4_1','4_2'],q:'港灣的夜很長，它守在西岸的坡上，把每一艘歸來的船，都數成一盞小小的家燈。',t:'位於基隆港口萬人堆鼻，靠近白米甕砲台。燈表記載它以摩斯電碼「A」（・－）發光：先短後長，每 7 秒一次——真的是一座會打電報的燈塔。\n2020 年登錄為基隆市定古蹟，觀景平台可遠眺基隆港與基隆嶼。',addr:'基隆市中山區光華路51號',yr:'現塔 1962・2020 市定古蹟',no:'11330',code:'Mo(A)7s',zh:'摩斯電碼光(A) 7 秒',seq:[['w',.5],[0,1.5],['w',1],[0,4]],h:'40.2',r:'16.0*',st:'白色圓形磚塔；11.0 m',pos:'25°09′19.5″N 121°44′51.9″E',cd:'21,000'},
{n:'光華塔',tag:'兼具導航與觀光的燈塔',img:['n5','5_0'],q:'站上塔頂，一杯熱咖啡的蒸氣與港口的霧交疊，看見船正慢慢靠岸。',t:'光華塔矗立在基隆港西岸碎波堤的堤頭，造型仿照荷蘭鹿特丹的觀光塔，是一座深藍色、傘狀的鋼筋混凝土塔，高約 30 公尺。1965 年奠基，1966 年興建塔身時遭寇拉颱風摧毀，重新復工後於 1967 年竣工，同年 10 月 31 日舉行「放光儀式」。\n早年是港務局接待貴賓的場所，2000 年起開放民眾登塔，並設有 360 度環景咖啡廳，被稱為「臺灣第一座可以喝咖啡的燈塔」。登塔可近看大船進出內港、遠望基隆嶼與臺灣海峽，須從基隆火車站前的小艇碼頭搭船前往。',addr:'基隆市中山區・基隆港西岸碎波堤堤頭',yr:'1967（2000 開放登塔）',no:'—',code:'F.R.',zh:'紅定光（已熄）',seq:[['r',4]],hist:1,note:'光華塔目前已熄燈；原本為紅定光，連續發光、沒有明滅變化。',st:'深藍色傘狀鋼筋混凝土塔；約 30 m'},
{n:'基隆嶼燈塔',tag:'黑白條紋的海上孤塔',img:['n6','6_0','6_1'],q:'八公里外的海面上，一座黑白相間的孤島，替港口把夜色挑亮。',t:'基隆嶼位於基隆港東北約 8 公里的海上，八角形混凝土燈塔立在島頂，因此燈高達 189.3 公尺，是北海岸燈高最高的燈塔之一。\n外觀為黑白垂直條紋，以太陽能供電，與和平島同為基隆港的海上門神。',addr:'基隆市中正區基隆嶼',yr:'1980 年代興建',no:'11160',code:'Fl.5s',zh:'白閃光 5 秒',seq:[['w',.5],[0,4.5]],h:'189.3',r:'13.8',st:'黑白色垂直條紋八角形混凝土塔；12.3 m',pos:'25°11′33.9″N 121°47′13.1″E',cd:'8,000'},
{n:'彭佳嶼燈塔',tag:'距基隆港約 56 公里的離島燈塔',img:['n7','7_0','7_1','7_2'],q:'它立在最遠的浪尖，一年又一年，把白光遞給看不見岸的人。',t:'彭佳嶼距基隆港約 56 公里，現塔於 1909 年點燈，是日治時期完成的磚造燈塔，光力 864,000 燭光，四周皆見燈光。\n因位於軍事管制的離島，目前未開放一般民眾參觀。',addr:'基隆市中正區彭佳嶼',yr:'1909 現塔（初設 1897）',no:'10020',code:'Fl.15s',zh:'白閃光 15 秒',seq:[['w',1],[0,14]],est:1,h:'145.4',r:'25.3*',st:'白色圓形磚塔；26.2 m',pos:'25°37′48.5″N 122°04′49.8″E',cd:'864,000'},
{n:'鼻頭角燈塔',tag:'一明一暗地呼吸',img:['n8','8_0'],q:'岬角把海切成兩種藍，白色的塔站在中間，一明一暗地呼吸。',t:'位於東北角突出的鼻頭角岬，初建於 1897 年，現塔為白色混凝土圓塔。它是少見的「頓光」燈塔：亮 6 秒、暗 5 秒，亮的時間比暗的長。\n前往燈塔的步道段曾因岩層風化而封閉，造訪前請先確認開放狀況。',addr:'新北市瑞芳區鼻頭角',yr:'1971 現塔・初設 1897',no:'10200',code:'Oc.11s',zh:'白頓光 11 秒',seq:[['w',6],[0,5]],h:'65.3',r:'16.6*',st:'白色混凝土圓塔；12.3 m',pos:'25°07′43.5″N 121°55′24.7″E',cd:'28,000'},
{n:'三貂角燈塔',tag:'臺灣的眼睛',img:['n9','9_0'],q:'在島嶼最早迎接日出的地方，它把第一道光，寫進東邊的海。',t:'三貂角是臺灣本島最東的岬角，燈塔完工於 1935 年，塔高 16.5 公尺，素有「臺灣的眼睛」之稱。\n燈表記載：自 011° 至 021° 方位見紅光，其餘皆見白光；白光 650,000、紅光 110,000 燭光。',addr:'新北市貢寮區福連里馬崗街38號',yr:'1935',no:'10010',code:'Fl(2)WR.28s',zh:'白紅聯閃光(2) 28 秒',seq:[['w',1],[0,13],['r',1],[0,13]],proj:1,h:'100.6',r:'白 24.5*／紅 20.0*',st:'白色混凝土圓塔；16.5 m',pos:'25°00′30.5″N 122°00′05.6″E',cd:'白 650,000／紅 110,000'}
];
const X=[
{n:'白沙岬燈塔',code:'Al.Fl.WR.20s',zh:'白紅換色閃光 20 秒',seq:[['w',.2],[0,9.8],['r',.2],[0,9.8]],h:'36.6',r:'白 25.7／紅 22.6',no:'12170'},
{n:'芳苑燈塔',code:'Iso.10s',zh:'等相光 10 秒',seq:[['w',5],[0,5]],h:'35.7',r:'16.6*',no:'21060'},
{n:'高雄燈塔',code:'Fl(4)30s',zh:'聯閃光(4) 30 秒',seq:[['w',.4],[0,4.6],['w',.4],[0,4.6],['w',.4],[0,4.6],['w',.4],[0,14.6]],h:'58.2',r:'25.2*',no:'31340'},
{n:'琉球嶼燈塔',code:'LFl.8s',zh:'長閃光 8 秒',seq:[['w',2],[0,6]],h:'88.7',r:'14.3*',no:'32260'},
{n:'鵝鑾鼻燈塔',code:'Fl.10s',zh:'白閃光 10 秒',seq:[['w',1],[0,9]],h:'56.4',r:'27.2*',no:'32470'},
{n:'花蓮港燈塔',code:'Fl(3)G.12s',zh:'綠聯閃光(3) 12 秒',seq:[['g',1],[0,1],['g',1],[0,1],['g',1],[0,7]],h:'45.1',r:'9.8*',no:'41050'},
{n:'蘇澳燈塔',code:'Fl.WR.7s',zh:'白紅閃光 7 秒（依方位分弧）',seq:[['w',1],[0,6]],h:'56.1',r:'白 16.0*／紅 12.0*',no:'42210'},
{n:'漁翁島燈塔',code:'LFl(2)30s',zh:'聯長閃光(2) 30 秒',seq:[['w',1],[0,7],['w',1],[0,21]],h:'60.7',r:'25.1*',no:'51040'},
{n:'東引島燈塔',code:'Fl(3)15s',zh:'聯閃光(3) 15 秒',seq:[['w',.5],[0,1.5],['w',.5],[0,1.5],['w',.5],[0,10.5]],h:'97.8',r:'12.1',no:'52140'}
];
const TY=[
{n:'定光',c:'F',d:'持續發光、不閃爍。常見於港口燈杆。',seq:[['w',4]],ex:'例：麥寮港疊標 綠定光 F.G.',col:'g'},
{n:'閃光',c:'Fl',d:'亮的時間比暗短，規律地單次閃光。',seq:[['w',1],[0,9]],ex:'例：鵝鑾鼻燈塔 Fl.10s'},
{n:'長閃光',c:'LFl',d:'單次閃光持續 2 秒以上。',seq:[['w',2],[0,6]],ex:'例：淡水港燈塔 LFl.8s'},
{n:'聯閃光',c:'Fl(n)',d:'每組連閃數次，再接一段長暗。',seq:[['w',.4],[0,4.6],['w',.4],[0,4.6],['w',.4],[0,4.6],['w',.4],[0,14.6]],ex:'例：高雄燈塔 Fl(4)30s'},
{n:'頓光',c:'Oc',d:'亮的時間比暗長，像在呼吸時短暫閉眼。',seq:[['w',6],[0,5]],ex:'例：鼻頭角燈塔 Oc.11s'},
{n:'等相光',c:'Iso',d:'亮與暗的時間完全相等。',seq:[['w',5],[0,5]],ex:'例：芳苑燈塔 Iso.10s'},
{n:'摩斯電碼光',c:'Mo',d:'以長短閃光拼出一個摩斯字母。',seq:[['w',.5],[0,1.5],['w',1],[0,4]],ex:'例：基隆燈塔 Mo(A)7s（・－）'},
{n:'換色光',c:'Al',d:'同一節奏中輪流發出不同顏色。',seq:[['w',.2],[0,9.8],['r',.2],[0,9.8]],ex:'例：白沙岬燈塔 Al.Fl.WR.20s'}
];
const ARD={"鼻頭角燈塔": "const int ledPin = 13;\n\nvoid setup() {\n  pinMode(ledPin, OUTPUT);\n}\n\n// 這裡面的程式碼會一直「重複循環」\nvoid loop() {\n  // 【步驟 1】燈泡亮起，並維持 6 秒\n  digitalWrite(ledPin, HIGH);\n  delay(6000); \n\n  // 【步驟 2】燈泡熄滅，並維持 5 秒\n  digitalWrite(ledPin, LOW);\n  delay(5000); \n  \n  // 執行到這裡後，Arduino 會自動跳回 loop() 的第一行\n  // 重新執行【步驟 1】，無限循環下去...\n}", "基隆燈塔": "// 定義控制 LED 的引腳為 Pin 13\nconst int ledPin = 13;\n\nvoid setup() {\n  // 將 Pin 13 設定為輸出模式\n  pinMode(ledPin, OUTPUT);\n}\n\nvoid loop() {\n  // === 第一階段：亮 0.5 秒 ===\n  digitalWrite(ledPin, HIGH);\n  delay(500);  // 500 毫秒 = 0.5 秒\n\n  // === 第二階段：暗 1.5 秒 ===\n  digitalWrite(ledPin, LOW);\n  delay(1500); // 1500 毫秒 = 1.5 秒\n\n  // === 第三階段：亮 1 秒 ===\n  digitalWrite(ledPin, HIGH);\n  delay(1000); // 1000 毫秒 = 1 秒\n\n  // === 第四階段：暗 4 秒 ===\n  digitalWrite(ledPin, LOW);\n  delay(4000); // 4000 毫秒 = 4 秒\n\n  // 總計：0.5 + 1.5 + 1 + 4 = 7 秒\n  // 執行到此處後，會自動跳回 loop() 開頭重新循環\n}", "富貴角燈塔": "// 模擬台灣最北端：富貴角燈塔燈質 Fl(2) W 15s\n// 每 15 秒連續閃爍白光 2 次\nconst int ledPin = 13;\n\nvoid setup() {\n  // 將 Pin 13 設定為輸出模式\n  pinMode(ledPin, OUTPUT);\n}\n\nvoid loop() {\n  // === 【第一閃】 ===\n  digitalWrite(ledPin, HIGH);\n  delay(1000);  // 亮 1 秒\n\n  // === 【兩閃之間的小間隔】 ===\n  digitalWrite(ledPin, LOW);\n  delay(1000);  // 暗 1 秒\n\n  // === 【第二閃】 ===\n  digitalWrite(ledPin, HIGH);\n  delay(1000);  // 亮 1 秒\n\n  // === 【週期結束後的長暗滅（大間隔）】 ===\n  digitalWrite(ledPin, LOW);\n  delay(12000); // 暗 12 秒（讓總週期剛好 1 + 1 + 1 + 12 = 15 秒）\n\n  // 自動跳回 loop() 開頭，無限重複富貴角燈塔的閃爍節奏\n}", "基隆嶼燈塔": "// 模擬台灣最早太陽能燈塔：基隆嶼（基隆島）燈塔燈質 Fl W 5s\n// 每 5 秒閃爍一次純白光（明 0.5 秒、暗 4.5 秒）\n\nconst int whitePin = 13; // 白色 LED 依然接在 Pin 13\n\nvoid setup() {\n  // 將 Pin 13 設定為輸出模式\n  pinMode(whitePin, OUTPUT);\n}\n\nvoid loop() {\n  // === 【白閃光】 ===\n  digitalWrite(whitePin, HIGH);\n  delay(500);   // 白燈短暫亮起 0.5 秒（500 毫秒）\n\n  // === 【長暗滅】 ===\n  digitalWrite(whitePin, LOW);\n  // 0.5秒(亮) + 4.5秒(暗) = 總共 5 秒一個完整週期\n  delay(4500);  // 全暗 4.5 秒（4500 毫秒）\n\n  // 自動跳回 loop() 開頭重新循環\n}", "三貂角燈塔": "int whiteLED = 12;\nint redLED = 13;\n\nvoid setup() {\n  pinMode(whiteLED, OUTPUT);\n  pinMode(redLED, OUTPUT);\n}\n\nvoid loop() {\n\n  // 白光亮\n  digitalWrite(whiteLED, HIGH);\n  delay(1000); // 白光1秒\n\n  digitalWrite(whiteLED, LOW);\n  delay(13000); // 暗13秒\n\n  // 紅光亮\n  digitalWrite(redLED, HIGH);\n  delay(1000); // 紅光1秒\n\n  digitalWrite(redLED, LOW);\n  delay(13000); // 暗13秒\n\n}", "淡水燈塔": "// 淡水燈塔\nint mainLight = 13;   // 主燈\nint whiteLight = 12;  // 導燈白\nint redLight = 11;    // 導燈紅\nint greenLight = 10;  // 導燈綠\n\nvoid setup() {\n  pinMode(mainLight, OUTPUT);\n  pinMode(whiteLight, OUTPUT);\n  pinMode(redLight, OUTPUT);\n  pinMode(greenLight, OUTPUT);\n}\n\nvoid loop() {\n\n  // =====================\n  // 主燈：亮2秒，暗6秒\n  // =====================\n\n  digitalWrite(mainLight, HIGH);\n\n  // 導燈：亮2秒\n  digitalWrite(whiteLight, HIGH);\n  digitalWrite(redLight, HIGH);\n  digitalWrite(greenLight, HIGH);\n\n  delay(2000);\n\n  // 主燈、導燈全部熄滅\n  digitalWrite(mainLight, LOW);\n  digitalWrite(whiteLight, LOW);\n  digitalWrite(redLight, LOW);\n  digitalWrite(greenLight, LOW);\n\n  // 暗2秒（導燈週期）\n  delay(2000);\n\n  // =====================\n  // 主燈繼續暗\n  // 導燈再次亮2秒\n  // =====================\n\n  digitalWrite(whiteLight, HIGH);\n  digitalWrite(redLight, HIGH);\n  digitalWrite(greenLight, HIGH);\n\n  delay(2000);\n\n  // 導燈熄滅\n  digitalWrite(whiteLight, LOW);\n  digitalWrite(redLight, LOW);\n  digitalWrite(greenLight, LOW);\n\n  // 主燈暗到滿6秒\n  delay(2000);\n\n}", "球子山燈塔": "int ledPin = 13;\n\nvoid setup() {\n  pinMode(ledPin, OUTPUT);\n}\n\nvoid loop() {\n\n  // 燈亮 3 秒\n  digitalWrite(ledPin, HIGH);\n  delay(3000);\n\n  // 燈暗 2 秒\n  digitalWrite(ledPin, LOW);\n  delay(2000);\n\n}", "光華塔": "int redLED = 13;\n\nvoid setup() {\n  pinMode(redLED, OUTPUT);\n}\n\nvoid loop() {\n  digitalWrite(redLED, HIGH);  // 紅燈持續亮\n}", "野柳燈桿": "// 定義控制 LED 的引腳為 Pin 13\nconst int ledPin = 13;\n\nvoid setup() {\n  // 將 Pin 13 設定為輸出模式\n  pinMode(ledPin, OUTPUT);\n}\n\nvoid loop() {\n  // 1. 讓燈泡亮起白長閃光（每 10 秒亮 3 秒、暗 7 秒，即明 3 秒、暗 7 秒） \n  digitalWrite(ledPin, HIGH);\n  delay(3000); // 持續 3000 毫秒（3 秒）\n\n  // 2. 讓燈泡熄滅\n  digitalWrite(ledPin, LOW);\n  delay(7000); // 持續 7000 毫秒（7 秒）\n\n  // 總計：3 + 7 = 10 秒一個週期，隨後自動重新循環\n}", "彭佳嶼燈塔": "// 模擬彭佳嶼燈塔燈質 Fl W 15s（控制引腳改為 Pin 13）\n// 每 15 秒閃爍一次純白光\n\nconst int whitePin = 13; // 白色 LED 改接在 Pin 13\n\nvoid setup() {\n  // 將 Pin 13 設定為輸出模式\n  pinMode(whitePin, OUTPUT);\n}\n\nvoid loop() {\n  // === 【大閃光】 ===\n  digitalWrite(whitePin, HIGH);\n  delay(1000);  // 白燈亮 1 秒\n\n  // === 【長暗滅（大間隔）】 ===\n  digitalWrite(whitePin, LOW);\n  // 1秒(亮) + 14秒(暗) = 總共 15 秒一個週期\n  delay(14000); // 全暗 14 秒\n\n  // 自動跳回 loop() 開頭重新循環\n}"};
const per=s=>s.reduce((a,b)=>a+b[1],0);
const state=(s,t)=>{const P=per(s);let x=t%P;for(const [c,d] of s){if(x<d)return c;x-=d}return 0};
const barHTML=(s,col)=>{const P=per(s);return s.map(([c,d])=>`<i style="width:${d/P*100}%;background:${c?C[col&&c==='w'?col:c]:'transparent'}"></i>`).join('')+'<b class="ph"></b>'};
const players=[]; // {bulb,bar,seq,col}
const t0=performance.now();

/* intro */
/* intro（只有首頁） */
const intro=$('#intro');let iT;
const endIntro=()=>{clearTimeout(iT);intro.classList.add('done');document.documentElement.classList.add('pop');document.body.classList.remove('intro');setTimeout(()=>intro.remove(),1000);$$('.hero .rv').forEach(e=>e.classList.add('in'))};
if(!intro){document.documentElement.classList.add('pop')}
else if(matchMedia('(prefers-reduced-motion:reduce)').matches||location.hash.length>1||sessionStorage.getItem('sg-intro')){intro.remove();document.body.classList.remove('intro');document.documentElement.classList.add('pop')}
else{document.body.classList.add('intro');try{sessionStorage.setItem('sg-intro','1')}catch(e){}
 iT=setTimeout(endIntro,3050);$('#skip').onclick=endIntro;intro.addEventListener('click',endIntro)}
if($('#hero')){
/* hero */
const H=[[0,'1/span 2','1/span 3'],[1,'10/span 3','1/span 2'],[3,'3/span 2','4/span 2'],[4,'10/span 2','3/span 2'],[6,'1/span 2','5/span 2'],[7,'3/span 2','1/span 2'],[8,'12/span 1','5/span 2'],[9,'9/span 3','5/span 2']];
const sent=(t,b,st)=>t.match(/[^：，。；！？]+[：，。；！？]?/g).map((x,k)=>`<span class="hblk hs" style="--bd:${(b+k*st).toFixed(2)}s"><span class="hin">${x}</span></span>`).join('');
$('#hero').innerHTML=`<div class="h-title rv"><span class="lab">燈塔 × 紙電路</span><h1><span class="sr">拾光 PICK UP THE LIGHT</span><i class="logo" aria-hidden="true"></i><span class="pul" aria-hidden="true">PICK UP THE LIGHT</span></h1><p class="sub">${sent('拾起韶華：在紙層與頻率間，重繪島嶼的百年光芒',.35,.2)}</p><div class="col"><p>${sent('了解燈塔的故事與人文歷史，讀懂每一座燈塔獨一無二的閃爍節奏，再用一條銅箔膠帶，讓紙上的燈塔重新亮起來。',.95,.2)}</p></div><a class="go hblk" style="--bd:1.85s" href="#tape"><span class="hin">[ 開始探索 ↓ ]</span></a></div>`;
/* 置中標點懸掛：行尾的全形「，。」不佔置中寬度，讓文字本身對齊中線 */
{const hang=()=>{const ss=[...document.querySelectorAll('.h-title .hblk.hs')];ss.forEach(x=>x.classList.remove('eol'));
 ss.forEach((x,i)=>{if(!/[，。、；：！？]$/.test(x.textContent))return;const n=ss[i+1];if(!n||n.parentElement!==x.parentElement||n.offsetTop-x.offsetTop>4)x.classList.add('eol')})};
 hang();document.fonts&&document.fonts.ready.then(hang);let ht=0;addEventListener('resize',()=>{clearTimeout(ht);ht=setTimeout(hang,120)})}
/* 首頁背景：燈塔插畫底圖，游標經過方格放大、冒出藍點（參考 Tom Miller〈Canvas Grid Mouse Effect〉） */
{const hero=$('#hero'),cv=document.createElement('canvas');cv.id='hgrid';cv.setAttribute('aria-hidden','true');hero.prepend(cv);
 const ctx=cv.getContext('2d'),src=document.createElement('canvas'),sctx=src.getContext('2d'),img=new Image(),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
 let W=0,H=0,R=1,B=60,boxes=[],ok=true,vis=true,dirty=true,init=false;const m={x:0,y:0,x2:0,y2:0,s:0};
 const size=()=>{R=Math.min(2,devicePixelRatio||1);const r=hero.getBoundingClientRect();W=Math.round(r.width*R);H=Math.round(r.height*R);if(!W||!H)return;
  cv.width=src.width=W;cv.height=src.height=H;
  sctx.fillStyle='#fff';sctx.fillRect(0,0,W,H);if(img.naturalWidth){const k=(W/H<1?Math.min:Math.max)(W/img.naturalWidth,H/img.naturalHeight),iw=img.naturalWidth*k,ih=img.naturalHeight*k;const ix=(W-iw)/2,iy=(H-ih)/2,t=document.createElement('canvas');t.width=W;t.height=H;const tc=t.getContext('2d');tc.drawImage(img,ix,iy,iw,ih);
   const y0=Math.max(0,iy),y1=Math.min(H,iy+ih),gr=tc.createLinearGradient(0,y0,0,y1);[[0,0],[.1,1],[.7,1],[.86,.45],[1,0]].forEach(([o,a])=>gr.addColorStop(o,`rgba(0,0,0,${a})`));
   tc.globalCompositeOperation='destination-in';tc.fillStyle=gr;tc.fillRect(0,0,W,H);sctx.drawImage(t,0,0)}
  B=Math.round((innerWidth<700?44:64)*R);boxes=[];for(let x=0;x<=W;x+=B)for(let y=0;y<=H;y+=B)boxes.push({x,y,s:0});
  if(!init){init=true;m.x=m.x2=W/2;m.y=m.y2=H*.46}dirty=true};
 const draw=()=>{ctx.clearRect(0,0,W,H);ctx.drawImage(src,0,0);if(RM)return;
  for(const c of boxes){const d=Math.hypot(c.x-m.x,c.y-m.y);c.s=1-Math.min(1,d/W/Math.max(m.s,1e-4));if(c.s<.001)continue;const b=B*c.s;
   ctx.drawImage(src,c.x+b/2,c.y+b/2,Math.max(.5,B-b),Math.max(.5,B-b),c.x,c.y,B,B)}
  ctx.fillStyle='#289eff';for(const c of boxes){if(c.s<.001)continue;ctx.beginPath();ctx.arc(c.x,c.y,B*.15*c.s,0,Math.PI*2);ctx.fill()}};
 const loop=()=>{requestAnimationFrame(loop);if(!ok||!vis||RM)return;
  m.x+=(m.x2-m.x)*.06;m.y+=(m.y2-m.y)*.06;m.s+=(Math.hypot(m.x2-m.x,m.y2-m.y)/W*2-m.s)*.03;
  if(!dirty&&Math.abs(m.x2-m.x)<.3&&Math.abs(m.y2-m.y)<.3&&m.s<.002)return;dirty=false;draw()};
 hero.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();m.x2=(e.clientX-r.left)*R;m.y2=(e.clientY-r.top)*R});
 img.onload=()=>{size();draw()};img.src='img/hero-bg.webp';size();draw();
 addEventListener('resize',()=>{size();draw()});
 new IntersectionObserver(es=>{vis=es[0].isIntersecting;dirty=true}).observe(hero);
 requestAnimationFrame(loop)}
}

/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
const watch=()=>$$('.rv:not(.in)').forEach(e=>{if(!e.closest('.hero')||!document.body.contains(intro))io.observe(e)});

/* 燈質 types */
if($('#types'))$('#types').innerHTML=TY.map((y,i)=>`<div class="type rv" style="--d:${(i%4)*.07}s"><div class="top"><h3>${y.n}</h3><span class="mono">${y.c}</span></div><p>${y.d}</p><div class="night-strip"><span class="bulb"></span><div class="bar">${barHTML(y.seq,y.col)}</div></div><div class="ex">${y.ex}</div></div>`).join('');
$$('#types .type').forEach((el,i)=>players.push({bulb:el.querySelector('.bulb'),ph:el.querySelector('.ph'),seq:TY[i].seq,col:TY[i].col}));
const hi=k=>{$$('#code span').forEach(s=>s.classList.toggle('hi',s.dataset.k===k))};
$$('#parts div,#code span').forEach(d=>{d.addEventListener('mouseenter',()=>hi(d.dataset.k));d.addEventListener('mouseleave',()=>hi(''))});

/* simulator data */
const SIM=T.map((t,i)=>({...t,i})).filter(t=>t.seq);
let cur=SIM[1];
const qk=+(new URLSearchParams(location.search).get('t'));const k0=Number.isInteger(qk)&&SIM.findIndex(s=>s.i===qk)>=0?SIM.findIndex(s=>s.i===qk):1;
const fillSel=el=>{if(el)el.innerHTML=SIM.map((s,k)=>`<option value="${k}">${s.n}　${s.nodata?'燈質待查':s.code}</option>`).join('')};
fillSel($('#simsel'));fillSel($('#codesel'));
if($('#stars')){const st=$('#stars');let sh='';for(let i=0;i<120;i++){const r=Math.random(),x=(Math.random()*1240).toFixed(1),y=(Math.pow(Math.random(),1.3)*300).toFixed(1);sh+=`<circle cx="${x}" cy="${y}" r="${(r<.75?.4+Math.random()*.5:.9+Math.random()*.7).toFixed(2)}" opacity="${(.2+Math.random()*.7).toFixed(2)}"/>`}st.innerHTML=sh}
if($('#waves')){let wv='';for(let i=0;i<6;i++)wv+=`<path d="M${-40+i*13} ${340+i*16} q20 -6 40 0${' t40 0'.repeat(33)}" opacity="${1-i*.13}"/>`;$('#waves').innerHTML=wv}
let simStart=performance.now();
const setCode=k=>{const pre=$('#code2');if(!pre)return;const s=SIM[k];if($('#codesel'))$('#codesel').value=k;const above=pre.getBoundingClientRect().top<0,h0=pre.offsetHeight;pre.textContent=ARD[s.n]||`// ${s.n}  ${s.code}`;const dh=pre.offsetHeight-h0;if(above&&dh){const y=scrollY+dh;lenis?lenis.scrollTo(y,{immediate:true,force:true}):scrollTo(0,y)}};
const pick=k=>{cur=SIM[k];simStart=performance.now();if(!$('#simsel'))return;$('#simsel').value=k;
 const P=per(cur.seq);$('#tlbar').innerHTML=barHTML(cur.seq);
 $('#ticks').innerHTML=[0,.25,.5,.75,1].map(f=>`<span>${(P*f).toFixed(P<10?1:0)}s</span>`).join('');
 $('#readout').innerHTML=[['燈質',cur.code],['中文',cur.zh],['燈高 (m)',cur.h||'—'],['光程 (浬)',cur.r||'—']].map(([a,b])=>`<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('');
 $('#est').textContent=cur.note?cur.note:cur.proj?`燈號 ${cur.no}｜明暗秒數依本專題的紙電路程式。`:cur.dark?'此燈已停止發光，燈表記為「熄」。':cur.est?`燈號 ${cur.no}｜燈表只記週期，閃光長度為示意。`:cur.src?cur.src+'。':`燈號 ${cur.no}｜明暗秒數依燈表記載。`;
 const sa=$('#sim2code');if(sa)sa.href='paper.html?t='+cur.i+'#arduino'};
if($('#simsel'))$('#simsel').addEventListener('change',e=>pick(+e.target.value));
if($('#codesel'))$('#codesel').addEventListener('change',e=>setCode(+e.target.value));
pick(k0);setCode(k0);
if($('#sw')){
/* paper circuit */
$('#sw').onclick=()=>{swOn=!swOn;$('#sw').setAttribute('aria-pressed',swOn);$('#flap').style.transform=swOn?'scaleX(-1)':'none';$('#sw').textContent=swOn?'[ 掀起開關 ]':'[ 摺下開關 ]';$('#pcstate').textContent=swOn?'電路接通':'電路未接通'};
$('#cp').onclick=async()=>{try{await navigator.clipboard.writeText($('#code2').textContent);$('#cpm').textContent='已複製'}catch(e){$('#cpm').textContent='請手動選取複製'}};
}
if($('#towers')){
/* tower gallery */
const N=T.length,RMQ=matchMedia('(prefers-reduced-motion:reduce)');
$('#tcards').innerHTML=T.map((t,i)=>`<div class="tcard"><button data-i="${i}" aria-label="${t.n}介紹"><div class="ph"><span class="win"><img src="img/${t.img[0]}.webp" alt="${t.n}插畫" loading="lazy"></span><span class="cap">${String(i+1).padStart(2,'0')}. ${t.n}</span></div></button></div>`).join('');
const cards=$$('.tcard');let tIdx=-1;
const towers=$('#towers');
const tProg=()=>{const r=towers.getBoundingClientRect();return Math.min(1,Math.max(0,-r.top/(r.height-innerHeight)))};
let ovr=null,curF=0,anim=0;
drawT=()=>{const p=tProg(),fr=p*(N-1),fk=Math.min(N-2,Math.floor(fr)),fe=Math.min(1,Math.max(0,(fr-fk-.3)/.55)),f=ovr!==null?ovr:fk+fe*fe*(3-2*fe),sx=innerWidth<700?52:34,sy=innerWidth<700?16:21;
 curF=f;cards.forEach((c,i)=>{const d=i-f,a=Math.abs(d);c.style.transform=`translate(calc(-50% + ${d*sx}vw), calc(-50% + ${-d*sy}vh)) scale(${Math.max(.35,1-a*.26)}) rotate(${d*3}deg)`;c.style.opacity=Math.max(0,1-a*.5);c.style.zIndex=100-Math.round(a*10);c.style.pointerEvents=a<.5?'auto':'none';c.inert=!RMQ.matches&&a>=.5;c.classList.toggle('act',a<.5)});
 $('#tbar').style.width=(ovr!==null?f/(N-1):p)*100+'%';const k=Math.min(N-1,Math.round(f));if(k!==tIdx){tIdx=k;const t=T[k];$('#tno').textContent=`${String(k+1).padStart(2,'0')} / ${N}　${t.code!=='—'?t.code:''}`;$('#tname').textContent=t.n;$('#ttag').textContent=t.tag}};
const goT=k=>{k=Math.max(0,Math.min(N-1,k));const y=towers.offsetTop+(towers.offsetHeight-innerHeight)*(k===0?0:(k-.15)/(N-1))+2;lenis?lenis.scrollTo(y,{duration:1.1}):scrollTo({top:y,behavior:'smooth'})};
$('#tprev').onclick=()=>goT(tIdx-1);$('#tnext').onclick=()=>goT(tIdx+1);
addEventListener('keydown',e=>{if(RMQ.matches)return;const r=towers.getBoundingClientRect();if(r.top<=1&&r.bottom>=innerHeight-1&&!dlg.open){if(e.key==='ArrowRight'){goT(tIdx+1);e.preventDefault()}if(e.key==='ArrowLeft'){goT(tIdx-1);e.preventDefault()}}});
/* 燈塔輪播：拖拽（滑鼠＋手機）——卡片 1:1 跟手，放開後以彈簧帶著甩動速度停到最近一張 */
{const stg=towers.querySelector('.stage');let dg=null,moved=false;
 const yFor=k=>towers.offsetTop+(towers.offsetHeight-innerHeight)*(k===0?0:(k-.15)/(N-1))+2;
 const settle=(k,v0)=>{cancelAnimationFrame(anim);k=Math.max(0,Math.min(N-1,k));let x=ovr!==null?ovr:curF,v=v0||0,last=performance.now();
  const step=now=>{const dt=Math.min(.032,Math.max(.001,(now-last)/1000));last=now;const a=-190*(x-k)-25*v;v+=a*dt;x+=v*dt;ovr=x;drawT();
   if(Math.abs(x-k)<.003&&Math.abs(v)<.03){ovr=k;drawT();const y=yFor(k);lenis?lenis.scrollTo(y,{immediate:true,force:true}):scrollTo(0,y);ovr=null;drawT();anim=0;return}
   anim=requestAnimationFrame(step)};anim=requestAnimationFrame(step)};
 stg.addEventListener('dragstart',e=>e.preventDefault());
 stg.addEventListener('pointerdown',e=>{if(e.button!==0||e.target.closest('.tnav,#topen'))return;const r=towers.getBoundingClientRect();if(r.top>1||r.bottom<innerHeight-1)return;
  dg={x:e.clientX,y:e.clientY,id:e.pointerId,f0:ovr!==null?ovr:curF,x0:0,v:0,lt:performance.now(),lx:null,touch:e.pointerType!=='mouse'};moved=false});
 addEventListener('pointermove',e=>{if(!dg||e.pointerId!==dg.id)return;const dx=e.clientX-dg.x,dy=e.clientY-dg.y;
  if(!moved){if(Math.hypot(dx,dy)<(dg.touch?8:6))return;if(dg.touch&&Math.abs(dy)>Math.abs(dx)){dg=null;return}moved=true;cancelAnimationFrame(anim);anim=0;dg.f0=ovr!==null?ovr:curF;dg.x=e.clientX;dg.y=e.clientY;stg.classList.add('drag');try{stg.setPointerCapture(dg.id)}catch(_){}}
  const ddx=e.clientX-dg.x,ddy=e.clientY-dg.y,sx=innerWidth<700?52:34,sy=innerWidth<700?16:21,ux=sx*innerWidth/100,uy=-sy*innerHeight/100;
  const dc=dg.touch?-ddx/ux:-(ddx*ux+ddy*uy)/(ux*ux+uy*uy);let x=dg.f0+dc;if(x<0)x*=.35;else if(x>N-1)x=N-1+(x-N+1)*.35;
  const now=performance.now();if(dg.lx!==null){const dt=(now-dg.lt)/1000;if(dt>0)dg.v=dg.v*.5+((x-dg.lx)/dt)*.5}dg.lx=x;dg.lt=now;ovr=x;drawT()});
 const end=e=>{if(!dg||e.pointerId!==dg.id)return;const d=dg;dg=null;stg.classList.remove('drag');if(!moved)return;
  let v=performance.now()-d.lt>90?0:Math.max(-12,Math.min(12,d.v));const x=ovr!==null?ovr:curF,k0=Math.round(d.f0);
  let k=Math.round(x+v*.16);k=Math.max(k0-2,Math.min(k0+2,k));if(k===k0&&Math.abs(x-d.f0)>.12&&Math.sign(x-d.f0)===Math.sign(v||x-d.f0))k=k0+Math.sign(x-d.f0);
  settle(k,v);setTimeout(()=>{moved=false},0)};
 addEventListener('pointerup',end);addEventListener('pointercancel',end);
 stg.addEventListener('click',e=>{if(moved){e.stopPropagation();e.preventDefault()}},true)}

/* dialog */
const dlg=$('#dlg');
const openD0=i=>{const t=T[i];$('#dpics').innerHTML=t.img.map((s,k)=>`<img src="img/${s}.webp" alt="${t.n}插畫 ${k+1}"${k?'':' class="on"'}>`).join('')+(t.img.length>1?`<span class="cnt">1 / ${t.img.length}</span>`:'');
 const rows=[['燈號',t.no,1],['燈質',t.code,1],['光態',t.zh],['燈高 (m)',t.h||'—',1],['光程 (浬)',t.r||'—',1],['光力 (燭光)',t.cd||'—',1],['構造',t.st||'—'],['位置',t.pos||'—',1],['地址',t.addr],['興建年代',t.yr]];
 $('#dtxt').innerHTML=`<section class="dsec"><span class="lab dr">${String(i+1).padStart(2,'0')} / ${N}　${esc(t.tag)}</span><h2 class="dr">${esc(t.n)}</h2><blockquote class="dr">「${esc(t.q)}」</blockquote><span class="dhint dr">向下捲動 ↓</span></section><section class="dsec"><span class="lab dr">介紹</span>${t.t.split('\n').map((p,k)=>`<p class="dr dw" style="--bd:${(k*.14).toFixed(2)}s"><span class="hin">${esc(p)}</span></p>`).join('')}</section><section class="dsec"><span class="lab dr">燈塔資料</span><dl class="dr">${rows.filter(r=>r[1]&&r[1]!=='—').map(([a,b,m])=>`<div><dt>${a}</dt><dd${m?' class="m"':''}>${esc(b)}</dd></div>`).join('')}</dl>${t.fog?`<p class="dr" style="margin-bottom:14px"><a class="go" href="${t.fog}" target="_blank" rel="noopener">[ 觀看富貴角電霧號影片 ↗ ]</a></p>`:''}${t.src?`<p class="mono soft dr" style="font-size:12px;margin-bottom:14px">${esc(t.src)}</p>`:''}${t.seq&&!t.dark?`<button class="btn dr" id="dsim">[ 在模擬器中點亮 ]</button>`:''}</section>`;
 const box=$('#dlg .dl');box.scrollTop=0;
 dlg.showModal();lenis&&lenis.stop();requestAnimationFrame(()=>dlg.classList.add('show'));
 splitAll();
 dio&&dio.disconnect();dio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');dio.unobserve(e.target)}}),{root:box,rootMargin:'0px 0px -12% 0px'});
 $$('#dtxt .dr').forEach((e,k)=>{e.style.transitionDelay=(k<4?k*.1+.15:0)+'s';dio.observe(e)});
 const ims=$$('#dpics img'),cnt=$('#dpics .cnt'),pw=$('#dprog'),pf=pw&&pw.firstElementChild;let pT=0;if(pf){pf.style.transform='scaleY(0)';pw.classList.remove('on')}box.onscroll=()=>{if(pf){pf.style.transform=`scaleY(${Math.min(1,box.scrollTop/Math.max(1,box.scrollHeight-box.clientHeight))})`;pw.classList.add('on');clearTimeout(pT);pT=setTimeout(()=>pw.classList.remove('on'),900)}if(ims.length<2)return;const p=box.scrollTop/Math.max(1,box.scrollHeight-box.clientHeight),k=Math.min(ims.length-1,Math.floor(p*ims.length*.999));ims.forEach((m,n)=>m.classList.toggle('on',n===k));if(cnt)cnt.textContent=`${k+1} / ${ims.length}`};
 const b=$('#dsim');if(b)b.onclick=()=>{location.href='sim.html?t='+i}};
const splitLines=(el,base,step)=>{const txt=el.dataset.txt||el.textContent;el.dataset.txt=txt;el.classList.remove('lines');
 el.innerHTML=[...txt].map(c=>`<span class="ch">${esc(c)}</span>`).join('');
 const lines=[];let top=null;el.querySelectorAll('.ch').forEach(s=>{const t=s.offsetTop;if(top===null||Math.abs(t-top)>4){lines.push('');top=t}lines[lines.length-1]+=s.textContent});
 el.classList.add('lines');el.innerHTML=lines.map((l,k)=>`<span class="ln" style="--bd:${(base+k*step).toFixed(2)}s"><span class="hin">${esc(l)}</span></span>`).join('');return lines.length};
const splitAll=()=>{const ps=$$('#dtxt .dsec:nth-child(2) p.dw');let n=0;ps.forEach(p=>{n+=splitLines(p,n*.12,.12)})};
let rsT=0;addEventListener('resize',()=>{clearTimeout(rsT);rsT=setTimeout(()=>{if(dlg.open)splitAll()},200)});
let dio=null;
const closeD0=()=>{dlg.classList.remove('show');setTimeout(()=>{dlg.close();lenis&&lenis.start()},350)};
/* polaroid flip transition (transform-only, two-face) */
const flipBg=document.createElement('div');flipBg.id='flipbg';document.body.append(flipBg);
const RMo=matchMedia('(prefers-reduced-motion:reduce)').matches;let flipBusy=false,flipI=-1;
const cardGeo=i=>{const c=cards[i];if(!c)return null;const ph=c.querySelector('.ph'),r=ph.getBoundingClientRect(),cs=getComputedStyle(c);if(+cs.opacity<.6||r.bottom<0||r.top>innerHeight||r.width<40)return null;let a=1,b=0;const m=cs.transform.match(/matrix\(([^)]+)\)/);if(m){const v=m[1].split(',').map(Number);a=v[0];b=v[1]}const sc=Math.hypot(a,b)||1,ps=getComputedStyle(ph),lw=parseFloat(ps.width),lh=parseFloat(ps.height);return{c,ph,op:Math.min(1,+cs.opacity),cx:r.left+r.width/2,cy:r.top+r.height/2,lw,lh,sc,w:lw*sc,h:lh*sc,rot:Math.atan2(b,a)*180/Math.PI}};
const D=1000,DC=1300,EIN='cubic-bezier(.5,0,.9,.55)',EOUT='cubic-bezier(.1,.45,.5,1)';
const VOUT=[{visibility:'visible'},{visibility:'visible',offset:.97},{visibility:'hidden'}],VIN=[{visibility:'hidden'},{visibility:'hidden',offset:.02},{visibility:'visible',offset:.03},{visibility:'visible'}];
const T3=(cx,cy,w,h,ry,rz,sc)=>`translate3d(${cx-w/2}px,${cy-h/2}px,0) perspective(2200px) rotateY(${ry}deg) rotate(${rz}deg) scale(${sc})`;
const buildFlip=(g,B,ph)=>{const f=document.createElement('div');f.className='flip';
 const F=document.createElement('div');F.className='ff';F.style.cssText=`width:${g.lw}px;height:${g.lh}px`;F.innerHTML=`<div class="tcard">${ph.outerHTML}</div>`;
 const K=document.createElement('div');K.className='fb';K.style.cssText=`width:${B.w}px;height:${B.h}px`;
 const dl=$('#dlg .dl').cloneNode(true);dl.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));K.append(dl);{const xb=$('#dx').cloneNode(true);xb.removeAttribute('id');K.append(xb)}
 f.append(F,K);document.body.append(f);dl.scrollTop=$('#dlg .dl').scrollTop;
 const mx=(g.cx+B.cx)/2,my=(g.cy+B.cy)/2,Hm=(g.h+B.h)/2,sm=Hm/g.lh,sk=Hm/B.h;
 return{f,F,K,mx,my,sm,fa:[T3(g.cx,g.cy,g.lw,g.lh,0,g.rot,g.sc),T3(mx,my,g.lw,g.lh,90.5,0,sm)],ka:[T3(mx,my,B.w,B.h,-90.5,0,sk),T3(B.cx,B.cy,B.w,B.h,0,0,1)]}};
const bRect=()=>{const r=dlg.getBoundingClientRect();return{w:r.width,h:r.height,cx:r.left+r.width/2,cy:r.top+r.height/2}};
const flipSnd=new Audio('audio/flipcard.mp3');flipSnd.preload='auto';flipSnd.volume=.8;
const dropSnd=new Audio('audio/carddrop.mp3');dropSnd.preload='auto';dropSnd.volume=.5;
const playDrop0=()=>{try{dropSnd.pause();dropSnd.currentTime=.6;const p=dropSnd.play();p&&p.catch(()=>{})}catch(e){}};
const playFlip0=()=>{try{flipSnd.pause();flipSnd.currentTime=.1;const p=flipSnd.play();p&&p.catch(()=>{})}catch(e){}};
/* Web Audio：每次點擊都是新的播放，連續點也不會被前一次吃掉；不支援時退回 <audio> */
const ACx=window.AudioContext||window.webkitAudioContext;let actx=null;const sbuf={};
try{if(ACx){actx=new ACx();[['flip','audio/flipcard.mp3'],['drop','audio/carddrop.mp3']].forEach(([k,u])=>fetch(u).then(r=>r.arrayBuffer()).then(a=>new Promise((ok,no)=>actx.decodeAudioData(a,ok,no))).then(b=>{sbuf[k]=b}).catch(()=>{}))}}catch(e){actx=null}
const wake=()=>{if(actx&&actx.state!=='running')actx.resume().catch(()=>{})};['pointerdown','touchend','click','keydown'].forEach(t=>addEventListener(t,wake,{capture:true,passive:true}));
const sfx=(k,off,vol,fb)=>{if(actx&&sbuf[k]){try{wake();const src=actx.createBufferSource(),g=actx.createGain();g.gain.value=vol;src.buffer=sbuf[k];src.connect(g);g.connect(actx.destination);src.start(0,off);return}catch(e){}}fb()};
const playDrop=()=>sfx('drop',.6,.5,playDrop0);
const playFlip=()=>sfx('flip',.1,.8,playFlip0);
let pendI=-1;
const openD=i=>{if(flipBusy){if(!dlg.open)pendI=i;return}if(dlg.open)return;pendI=-1;playFlip();const g=RMo?null:cardGeo(i);if(!g){flipI=-1;openD0(i);return}
 flipBusy=true;flipI=i;dlg.classList.add('hold','snap','show');openD0(i);
 requestAnimationFrame(()=>{const B=bRect(),x=buildFlip(g,B,g.ph);g.c.style.visibility='hidden';
  x.F.animate([{transform:x.fa[0],opacity:g.op},{transform:x.fa[1],opacity:1}],{duration:D/2,easing:EIN,fill:'forwards'});
  x.K.animate(x.ka.map(t=>({transform:t})),{duration:D/2,delay:D/2,easing:EOUT,fill:'both'});x.F.animate(VOUT,{duration:D/2,fill:'forwards'});x.K.animate(VIN,{duration:D/2,delay:D/2,fill:'both'});
  const bg=flipBg.animate([{opacity:0},{opacity:1}],{duration:D*.8,easing:'ease-out',fill:'forwards'});
  setTimeout(()=>{dlg.classList.add('bd0');dlg.classList.remove('hold');requestAnimationFrame(()=>requestAnimationFrame(()=>{x.f.remove();bg.cancel();dlg.classList.remove('snap','bd0');flipBusy=false}))},D+20)})};
const closeD=()=>{if(flipBusy||!dlg.open)return;const i=flipI,g=i>=0?cardGeo(i):null;if(i<0||!g){playDrop();if(i>=0&&cards[i])cards[i].style.visibility='';flipI=-1;closeD0();return}
 flipBusy=true;flipI=-1;let dk=false;dropSnd.muted=true;dropSnd.play().then(()=>{if(!dk){dropSnd.pause();dropSnd.muted=false}}).catch(()=>{dropSnd.muted=false});setTimeout(()=>{dk=true;dropSnd.muted=false;playDrop()},Math.round(DC*.36+DC*.64*.8)-30);const B=bRect(),x=buildFlip(g,B,g.ph);x.F.style.transform=x.fa[1];x.K.style.transform=x.ka[1];
 requestAnimationFrame(()=>{dlg.classList.add('snap','hold');dlg.classList.remove('show');dlg.close();
  const C1=Math.round(DC*.36),C2=DC-C1;x.K.animate(x.ka.slice().reverse().map(t=>({transform:t})),{duration:C1,easing:'cubic-bezier(.45,0,.85,.5)',fill:'forwards'});x.F.animate([{transform:x.fa[1],opacity:1,easing:'cubic-bezier(.2,.55,.35,1)'},{transform:T3(g.cx,g.cy-4,g.lw,g.lh,0,g.rot,g.sc*1.012),opacity:1,offset:.6,easing:'cubic-bezier(.3,0,.2,1)'},{transform:x.fa[0],opacity:g.op}],{duration:C2,delay:C1,fill:'both'});x.K.animate(VOUT,{duration:C1,fill:'forwards'});x.F.animate(VIN,{duration:C2,delay:C1,fill:'both'});
  
  flipBg.style.opacity='';flipBg.animate([{opacity:1},{opacity:0}],{duration:DC*.85,easing:'cubic-bezier(.4,0,.2,1)'});
  setTimeout(()=>{g.c.style.visibility='';requestAnimationFrame(()=>{x.f.remove();dlg.classList.remove('snap','hold');flipBusy=false;lenis&&lenis.start();if(pendI>=0){const k=pendI;pendI=-1;openD(k)}})},DC+30)})};
dlg.addEventListener('wheel',e=>{if(!e.target.closest('.dl'))e.preventDefault()},{passive:false});dlg.addEventListener('touchmove',e=>{if(!e.target.closest('.dl'))e.preventDefault()},{passive:false});
$('#dx').onclick=closeD;dlg.addEventListener('click',e=>{if(e.target===dlg)closeD()});dlg.addEventListener('cancel',e=>{e.preventDefault();closeD()});
$('#tcards').addEventListener('click',e=>{const b=e.target.closest('button');if(b)openD(+b.dataset.i)});
$('#topen').onclick=()=>openD(tIdx);
document.addEventListener('click',e=>{const a=e.target.closest('.hopen');if(a){e.preventDefault();goT(+a.dataset.i);setTimeout(()=>openD(+a.dataset.i),1300)}});
}
if($('#gstart')){
/* game */
const GP=SIM.filter(s=>!s.dark&&!s.hist);let gs=0,gn=0,gDone=false;
const ask=()=>{if(gn>=10){gs=0;gn=0;$('#gscore').textContent='得分 0 / 10'}const pool=[...GP];gq=pool.splice(Math.floor(Math.random()*pool.length),1)[0];const ch=[gq];const P=per(gq.seq);
 const others=pool.filter(s=>s.code!==gq.code);
 while(ch.length<4&&others.length)ch.push(others.splice(Math.floor(Math.random()*others.length),1)[0]);ch.sort(()=>Math.random()-.5);
 gStart=performance.now();gDone=false;$('#gbar').innerHTML=barHTML(gq.seq);$('#gbar').style.visibility='hidden';
 $('#opts').innerHTML=ch.map(s=>`<button data-n="${esc(s.n)}">${esc(s.n)}</button>`).join('');$('#gmsg').textContent=`第 ${gn+1} / 10 題｜觀察燈光，週期約 ${P} 秒。`;$('#gstart').textContent='[ 下一題 ]'};
$('#gstart').onclick=ask;
$('#opts').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||gDone)return;gDone=true;gn++;const ok=b.dataset.n===gq.n;if(ok)gs++;
 $$('#opts button').forEach(x=>{if(x.dataset.n===gq.n)x.classList.add('ok');else if(x===b)x.classList.add('no')});$('#gbar').style.visibility='visible';
 $('#gmsg').textContent=(ok?'答對了！':'差一點。')+`這是${gq.n}：${gq.code}（${gq.zh}）。`+(gn>=10?`　10 題完成，總分 ${gs} / 10！`:'');$('#gscore').textContent=`得分 ${gs} / 10　第 ${gn} / 10 題`;if(gn>=10)$('#gstart').textContent='[ 再玩一次 ]'});
}
/* scroll-driven */
const tape=$('#tape'),strip=$('#strip'),panes=$$('.pane'),rings=$('#rings');
const hdr=document.querySelector('header');
$$('#nav a,#mdrawer a').forEach(a=>{const h=(a.getAttribute('href')||'').split('#')[0];if(h&&h.replace('.html','')===PAGE)a.classList.add('on')});
const onScroll=()=>{hdr.classList.toggle('sc',scrollY>8);
 if(tape){const r=tape.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight)));
  const top=strip.offsetTop,max=innerHeight-top-40;strip.style.height=Math.max(0,p*max*1.04)+'px';rings.style.strokeDashoffset=-p*900;
  const k=p<.24?0:p<.5?1:p<.8?2:3;panes.forEach((e,i)=>e.classList.toggle('on',i===k&&p>.02));
  $('#tick').style.opacity=p>.05?0:1}
 drawT()};
try{if(window.Lenis&&!matchMedia('(prefers-reduced-motion:reduce)').matches){lenis=new Lenis({lerp:.075,smoothWheel:true,wheelMultiplier:.9,touchMultiplier:1.2});lenis.on('scroll',onScroll);const raf=t=>{lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf)}}catch(e){lenis=null}
window.__lenis=lenis;addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||a.classList.contains('hopen'))return;const el=document.getElementById(a.getAttribute('href').slice(1));if(!el)return;e.preventDefault();lenis?lenis.scrollTo(el,{duration:1.3,offset:el.id==='top'?0:0}):el.scrollIntoView({behavior:'smooth'})});
/* light engine */
const scene=$('#scene'),lamp=$('#lampc'),light=$('#light'),clock=$('#sclock');
const tick=now=>{const t=(now-t0)/1000;
 players.forEach(p=>{const c=state(p.seq,t),P=per(p.seq);const col=c?C[p.col&&c==='w'?p.col:c]:0;p.bulb.style.background=col||'#1d4a85';p.bulb.style.boxShadow=col?`0 0 12px 3px ${col}`:'none';p.ph.style.left=(t%P)/P*100+'%'});
 const ts=(now-simStart)/1000;
 if(scene){const c=cur.dark?0:state(cur.seq,ts),P=per(cur.seq);light.style.opacity=c?1:0;if(c)scene.style.color=C[c];lamp.setAttribute('fill',c?C[c]:'#1d4a85');
  const ph=$('#tlbar .ph');if(ph){ph.style.left=(ts%P)/P*100+'%';ph.classList.toggle('dk',!!c)}clock.textContent=`${cur.n}　t = ${(ts%P).toFixed(1).padStart(4,' ')} s / ${P} s`}
 if($('#pcmode')){const pm=$('#pcmode').value,ledOn=swOn&&(pm==='F'||state(SIM[+pm].seq,ts));$('#glowc').setAttribute('opacity',ledOn?1:0);$('#ledc').setAttribute('fill',ledOn?'#fff3a8':'#fffbe6')}
 if(gq){const gt=(now-gStart)/1000,gc=state(gq.seq,gt),gb=$('#gbulb');gb.style.background=gc?C[gc]:'#1d4a85';gb.style.boxShadow=gc?`0 0 18px 5px ${C[gc]}`:'none';const gp=$('#gbar .ph');if(gp){gp.style.left=(gt%per(gq.seq))/per(gq.seq)*100+'%';gp.classList.toggle('dk',!!gc)}}
 requestAnimationFrame(tick)};
requestAnimationFrame(tick);
watch();onScroll();
if(!intro||!document.body.contains(intro))$$('.hero .rv').forEach(e=>e.classList.add('in'));
}
(()=>{
const $=s=>document.querySelector(s);
const dr=$('#mdrawer'),bk=$('#mback');let lastF=null;
const setExp=v=>document.querySelectorAll('[data-mopen]').forEach(b=>b.setAttribute('aria-expanded',v));
const openM=()=>{if(dr.classList.contains('on'))return;lastF=document.activeElement;dr.classList.add('on');bk.classList.add('on');dr.setAttribute('aria-hidden','false');setExp('true');window.__lenis&&window.__lenis.stop();setTimeout(()=>$('#mx').focus({preventScroll:true}),80)};
const closeM=(keep)=>{dr.classList.remove('on');bk.classList.remove('on');dr.setAttribute('aria-hidden','true');setExp('false');window.__lenis&&window.__lenis.start();if(!keep&&lastF&&lastF.focus)lastF.focus({preventScroll:true})};
document.addEventListener('click',e=>{const b=e.target.closest('[data-mopen]');if(b){e.preventDefault();dr.classList.contains('on')?closeM():openM()}});
$('#mx').onclick=()=>closeM();bk.onclick=()=>closeM();
dr.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a)closeM(true)});
addEventListener('keydown',e=>{if(!dr.classList.contains('on'))return;if(e.key==='Escape'){closeM();return}if(e.key!=='Tab')return;const f=[...dr.querySelectorAll('a[href],button')].filter(x=>x.offsetParent!==null),a=f[0],z=f[f.length-1],cur=document.activeElement;if(!a)return;if(!dr.contains(cur)){e.preventDefault();a.focus();return}if(e.shiftKey&&cur===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&cur===z){e.preventDefault();a.focus()}});
const bbp=document.querySelector('.bb-p');if(bbp){const up=()=>{const h=document.documentElement.scrollHeight-innerHeight;bbp.style.width=(h>0?Math.min(1,Math.max(0,scrollY/h)):0)*100+'%'};addEventListener('scroll',up,{passive:true});addEventListener('resize',up);up()}

bk.addEventListener('wheel',e=>e.preventDefault(),{passive:false});bk.addEventListener('touchmove',e=>e.preventDefault(),{passive:false});
})();

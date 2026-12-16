const scripts=`Web portal admin v2||P1|ประกาศและประวัติการจัดการเว็บ|4
Agongama core v2||P1|ผู้ใช้และบริการอากงอาม่า|3
Khomjiw Knowledge API V3||P2|ค้นคืนฐานความรู้|8
khomjiw AI||P2|ตอบคำถามด้วย AI|8
SEMS_WebApp||P2|เสนอขอ อนุมัติ เอกสาร เงินสดย่อย|9
Association connect||P2|สมาชิก ธุรกิจ สิทธิประโยชน์|10
Lantern Monitor||P2|ติดตามโคม ทีมและเส้นทาง|2
Virtual lantern||P2|บริการโคมออนไลน์|1
Asset||P2|ทะเบียนทรัพย์สิน|
Route||P3|จัดการเส้นทาง|2
Send orange||P3|กิจกรรมส่งส้ม|
Activity tracking||P2|ติดตามงานกิจกรรม|13
Lantern Chinese new year||P2|โคมเทศกาลตรุษจีน|1,2
fiveface||P3|บริการดูโหงวเฮ้ง|
Acc_test||P4|ทดสอบระบบ (คาดการณ์)|
act_board_ai||P3|AI กระดานกิจกรรม|13
Analytics||P3|วิเคราะห์ข้อมูล|
handwriting||P3|บริการลายมือ|
khomjiw||P2|ผู้ช่วยโคมจิ๋ว|8
poster||P3|จัดทำโปสเตอร์|
letter||P2|จัดทำจดหมาย|
stick-rewards||P3|ข้อมูลรางวัล|7
charity||P2|ข้อมูลการกุศล|11
photo_frame||P3|กรอบภาพกิจกรรม|3
act_board||P2|กระดานงานกิจกรรม|13
activity_admin||P2|จัดการกิจกรรม|6,13,14
referral _code||P3|รหัสแนะนำและการเข้าชม|5
interest||P3|บันทึกความสนใจ|14
appact||P3|บริการกิจกรรม|6,14
Plan||P2|เข้าถึงแบบแปลน|
Dashboards||P3|แสดงสรุปข้อมูล|
Certificates batch||P2|สร้างใบรับรองเป็นชุด|
Certificate||P2|สร้างใบรับรองหรือใบอนุโมทนา|
Meeting||P2|เอกสารประชุม|
Activity calendar||P3|ปฏิทินกิจกรรม|13`.split('\n').map(x=>x.split('|'));
const db=`แสงแห่งศรัทธา 2570||ยอดรับบริจาค|Donations:0
Lantern Monitor Database||ติดตามโคม|Sheet1:0,Activities:212157271,Years:256416901,Teams:861754353,Routes:1584677330
Agong_Ama_Database||ผู้ใช้ เซสชัน ประกาศ การ์ด กรอบภาพ|Users:1309605977,AdminSessionsV3:871002558,AdminUsersV3:915071884,Settings:661495978,Sessions:1456531710,Notice:1974346303,Popup:1991120487,GreetingCards:1391937486,PhotoFrame:317823276,TimeCapsules:263724134
Web Portal Admin Database||ประกาศและประวัติ|Announcements:0,Audit:866922103
referral _code_template||ลงทะเบียนแนะนำ ติดตั้ง เข้าชม|referral_register:946460645,referral_installs:1412394258,referral_visits:1120900316
Temple_Activity_System||คำถาม คำตอบ ผู้ชนะ|questions:0,answers:362334916,winners:110112022
Stick_rewards||รางวัล|sheet1:0
KOMJIW V2 - Knowledge Index||ดัชนีไฟล์และคิว|FILES:0,QUEUE:2088497119
SEMS_Databas||เอกสารภายในและอนุมัติ|SETTINGS:160903143,USERS:1018251661,ROLES:1942572311,DEPARTMENTS:1327006694,EXPENSE_TYPES:1653472159,APPROVAL_RULES:1346391603,WORKFLOW_STEPS:701110950,SUPPLIERS:637329669,WORK_REQUESTS:1470239783,REQUEST_ITEMS:1509704402,QUOTATIONS:1745849854,APPROVALS:1063850067,WORKFLOW_HISTORY:189098105,DOCUMENTS:1064646616,ACCOUNTING_HANDOFF:2055164797,PETTY_CASH_FUNDS:340095582,PETTY_CASH_TRANSACTIONS:1100876875,NOTIFICATION_RULES:772089244,NOTIFICATION_LOG:793880872,AUDIT_LOG:319319288
Association Connect Database||สมาชิก ธุรกิจ สิทธิประโยชน์|ชีต1:0,Categories:1762771492,Members:1592580516,Businesses:954878158,Privileges:1481719810,Sessions:687246222,Settings:1539724505
charity_data||การกุศล|Sheet1:2104930350,Settings:411692167
req_order||รายการคำขอ|ชีต1:0
Activity_board||กิจกรรม งาน ขอสนับสนุน ทีม|Activities:0,กิจกรรม:954361836,รายการงาน:409427480,SupportRequests:1882560322,Teams:49892677
agong_activity_template||คำถาม คำตอบ ผู้ชนะ ความสนใจ|answers:1364194665,question:1122945745,winners:180369420,config:1785567992,interest:977193152
people||ทะเบียนบุคลากร|members:710894667,honorary:1957734344,advisor:1427502252,executives:1217293761,employees:2057971037`.split('\n').map(x=>x.split('|'));
const folders=`All_manuals|
All_plan|
App script|
Certificate|
Charity_data|
Data Sheet|
Event_frame|
Faith lantern private slips|
Finance|
Images storage|
Khomjiw knowledge center|
Law documents|
Meeting|
poster_template|
SEMS_Documents|
VDO|
จดหมายเวียน_Output|
รูปคณะกรรมการบริหารและกรรมการกิตติมศักดิ์|`.split('\n').map(x=>x.split('|'));

const descriptions=[["Web portal admin v2","เว็บไซต์หลัก","จัดการข้อมูลและเมนูบริการของเว็บไซต์หลัก เพื่อให้ผู้ดูแลปรับรายการบริการและช่องทางเข้าสู่ระบบต่าง ๆ ได้จากส่วนบริหาร"],["Agongama core v2","เว็บไซต์อากงอาม่า","Backend API เวอร์ชันในโค้ด 3.0 รองรับการตั้งค่าประกาศ ป๊อปอัป การ์ดอวยพร และกรอบภาพ โดยมี doGet สำหรับสถานะและ doPost สำหรับรับคำขอ"],["SEMS_WebApp","เอกสารภายใน","รองรับการเสนอเอกสาร การอนุมัติ เอกสารแนบ และบันทึกเงินสดย่อยเพื่อการบริหารภายใน ไม่ใช่ระบบบัญชีหรือธุรกรรมเงินจริง"],["Asset","ทรัพย์สิน","จัดการข้อมูลทะเบียนทรัพย์สินศาลเจ้า เพื่อให้ผู้ดูแลค้นหาและติดตามข้อมูลทรัพย์สินสำหรับการบริหารต่อเนื่อง"],["Association connect","เครือข่ายสมาชิก","ให้สมาชิกปักหมุดร้านค้าบนแผนที่และประชาสัมพันธ์สินค้า เพื่อเชื่อมโยงสมาชิกและช่วยให้ค้นหาร้านค้าได้"],["Khomjiw Knowledge API V3","ฐานความรู้","API สำหรับเชื่อมข้อมูลความรู้ศาลเจ้ากับโคมจิ๋ว AI เพื่อใช้เป็นแหล่งข้อมูลประกอบการตอบคำถาม"],["khomjiw AI","ฐานข้อมูลกลาง","Google Workspace Data Gateway เวอร์ชัน 1.0.0 กำหนดชีตภาพรวม งานติดตาม มติและข้อเสนอ ประวัติงาน กำหนดการ คณะกรรมการ และรายงานประชุม ใช้เป็นช่องทางเชื่อมข้อมูลกลาง ไม่ควรระบุว่าเป็น LINE OA โดยไม่มีหลักฐาน"],["Lantern Monitor","ติดตามการลงพื้นที่","Shrine Activity Monitor 3.0 บันทึกเส้นทางบนแผนที่ ชื่อถนน ฝั่งถนน พิกัด ทีมและสถานะ รองรับหลายปีและหลายกิจกรรม มีเมนูใน Portal แล้ว"],["Auctions 70","งานสมโภช","ระบบประมูลสำหรับงานสมโภชปี 2570 ใช้สนับสนุนการจัดการข้อมูลที่เกี่ยวข้องกับกิจกรรมประมูล"],["Route","เส้นทาง","ระบบจัดเส้นทางสำหรับการปฏิบัติงานหรือกิจกรรม เชื่อมโยงกับงานติดตามเส้นทาง"],["fiveface","บริการออนไลน์","บริการดูโหงวเฮ้งในเชิงความเชื่อและวัฒนธรรม ไม่ใช่การยืนยันบุคลิกหรือความสามารถทางวิทยาศาสตร์"],["act_board_ai","กิจกรรม","กระดานกิจกรรมที่ใช้ AI ช่วยคิดแนวทางและเนื้อหากิจกรรมสำหรับผู้จัดงาน"],["Analytics","สถิติ","ระบบวิเคราะห์สถิติ เพื่อใช้ติดตามข้อมูลและประกอบการประเมินผล ของระบบงานที่เกี่ยวข้อง"],["handwriting","บริการออนไลน์","บริการดูลายมือในเชิงความเชื่อและวัฒนธรรม ไม่ใช่การประเมินทางวิทยาศาสตร์"],["khomjiw","Virtual Tour","โคมจิ๋วที่อยู่ในแอป Virtual Tour สำหรับสนับสนุนประสบการณ์การเยี่ยมชม แยกจากฐานข้อมูลกลางและ Knowledge API"],["poster","ประชาสัมพันธ์","เครื่องมือสร้างโปสเตอร์สำหรับสื่อสารและประชาสัมพันธ์กิจกรรมศาลเจ้า"],["letter","เอกสาร","เครื่องมือสร้างจดหมายและหนังสือทางการ เพื่อสนับสนุนงานเอกสารของสมาคม"],["stick-rewards","บริการออนไลน์","ระบบเชื่อมต่อเซียมซีเดิม ใช้สนับสนุนบริการเซียมซี และข้อมูลรางวัล"],["charity","กิจกรรม","ระบบสนับสนุนข้อมูลกิจกรรมการกุศลของศาลเจ้า"],["photo_frame","ประชาสัมพันธ์","เครื่องมือสร้างกรอบภาพสำหรับใช้ประกอบภาพกิจกรรมและสื่อประชาสัมพันธ์"],["act_board","กิจกรรม","กระดานกิจกรรมสำหรับแสดงข้อมูลกิจกรรม แยกจากส่วนที่ใช้ AI ช่วยคิด"],["activity_admin","กิจกรรม","ส่วนบริหารจัดการกิจกรรมสำหรับผู้ดูแล ใช้ดูแลข้อมูลกิจกรรมที่นำไปใช้งาน"],["referral_code","สมาชิก","ระบบจัดการรหัสแนะนำหรือรหัสอ้างอิงสำหรับกิจกรรมที่ใช้รหัสดังกล่าว"],["interest","กิจกรรม","API อ่านข้อมูลเนื้อหาที่น่าสนใจจากชีต interest ใน agong_activity_template ซึ่งมีหัวข้อ เนื้อหา ภาพ สถานะและลำดับแสดงผล ใช้กับกลุ่มบริการกิจกรรมอากงอาม่า"],["appact","กิจกรรม","ระบบกิจกรรมถาม-ตอบ ให้ผู้จัดสร้างคำถามและผู้เข้าร่วมตอบคำถาม"],["Plan","อาคารและสถานที่","เรียกดูแบบแปลนพื้นที่ อาคาร โครงสร้าง ประปาและไฟฟ้าจาก Google Drive แยกจากเครื่องมือออกแบบผังจัดงาน"],["Dashboards","บริหาร","แสดงข้อมูลสรุปเพื่อให้ผู้บริหารและผู้เกี่ยวข้องเห็นภาพรวมของข้อมูลที่ระบบรองรับ"],["Certificates batch","เอกสาร","สร้างเกียรติบัตรครั้งละหลายใบ เหมาะสำหรับกิจกรรมที่มีผู้รับจำนวนมาก"],["Certificate","เอกสาร","สร้างเกียรติบัตรรายบุคคล เหมาะกับการจัดทำเอกสารเฉพาะราย"],["Meeting","ประชุม","เชื่อมต่อข้อมูลรายงานการประชุมตามขอบเขตที่ยืนยันไว้ เพื่อสนับสนุนการเข้าถึงข้อมูลประชุม"],["Activity calendar","กิจกรรม","ปฏิทินกิจกรรมศาลเจ้า ใช้แสดงกำหนดการและช่วยวางแผนการเข้าร่วมกิจกรรม"]];
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const map=new Map(descriptions.map(x=>[x[0].trim().toLowerCase(),x]));
const related={
'asset':['ทะเบียนทรัพย์สิน','Data Sheet','req_order'],'send orange':['กิจกรรม','Activity_board'],'fiveface':['kmgame'],'acc_test':['App script'],'analytics':['Web Portal Admin Database','Activity_board'],'handwriting':['kmgame'],'poster':['poster_template'],'letter':['จดหมายเวียน_Output'],'plan':['All_plan'],'dashboards':['Activity_board','Data Sheet'],'certificates batch':['Certificate'],'certificate':['Certificate','Faith lantern private slips'],'meeting':['Meeting'],'auctions 70':['Data Sheet','Finance'],'referral _code':['referral _code_template'],'khomjiw ai':['ฐานข้อมูลกลางงานสมโภช','Khomjiw knowledge center'],'khomjiw':['Virtualtour'],'virtual lantern':['Faith lantern private slips'],'sems_webapp':['SEMS_Documents'],'khomjiw knowledge api v3':['Khomjiw knowledge center']};
const groups={'virtual lantern':'งานสมโภช','send orange':'กิจกรรม','activity tracking':'กิจกรรม','lantern chinese new year':'งานสมโภช','acc_test':'ทดสอบระบบ','referral _code':'สมาชิก'};
const rows=scripts.map(([n,id,p,d,refs])=>{const k=n.trim().toLowerCase();const v=map.get(k);map.delete(k);const names=[...new Set([...(refs?refs.split(',').map(k=>db[Number(k)-1]?.[0]).filter(Boolean):[]),...(related[k]||[])])];return {n,d:v?.[2]||d,group:v?.[1]||groups[k]||'ระบบสนับสนุน',extra:'ทรัพยากรที่เกี่ยวข้อง: '+(names.join(' / ')||'App script'),status:'ยืนยันรายการแล้ว'}});
for(const v of map.values()){if(v[0]==='referral_code'&&rows.some(x=>x.n==='referral _code'))continue;rows.push({n:v[0],group:v[1],d:v[2],extra:'ทรัพยากรที่เกี่ยวข้อง: '+(related[v[0].toLowerCase()]||['App script']).join(' / '),status:'รายการจากทะเบียนเดิม'});}
const cats=[{n:'เว็บไซต์และ Web App',hint:'ระบบงานและ Repository',rows:[{"n":"assetmgmt","d":"store, bulk checkout, maintenance, history, report, require, eventasset","extra":"รอทดสอบ","url":"https://github.com/kmkknweb/assetmgmt"},{"n":"webportal","d":"meetings, meeting-summarizer, people, manuals, lawdoc, finance, news-board, certificatebatch, act_board, act_plan, systemsportal, construcplan, electricity, water, ledplanner, digital, beliefs, about","extra":"รอทดสอบและตรวจสิทธิ์","url":"https://github.com/kmkknweb/webportal"},{"n":"webapp","d":"Admin, ประกาศ, Popup, activity, greetings-cards, photo-frame, charity, referral","extra":"รอทดสอบ","url":"https://github.com/kmkknweb/webapp"},{"n":"kmgame","d":"handwriting, fiveface, kongmarun, wheel-fortune, xiamsi-shake, xiamsi-shake_game","extra":"เกม AI รอตรวจเครดิต Claude","url":"https://github.com/kmkknweb/kmgame"},{"n":"khomjiw","d":"Cloudflare worker, admin, knowledge, voice, Apps Script","extra":"รอตรวจ Deployment","url":"https://github.com/kmkknweb/khomjiw"}],link:'https://github.com/kmkknweb'},{n:'Google Apps Script',hint:'โค้ดและระบบเบื้องหลัง',rows,link:'https://script.google.com/home'},{n:'Google Sheets',hint:'ตารางและฐานข้อมูล',rows:db.map(([n,id,d,t])=>({n,d,extra:'ชีตภายใน: '+t.split(',').map(x=>x.split(':')[0]).join(' / ')})),link:'https://sheets.google.com'},{n:'Google Drive',hint:'โฟลเดอร์จัดเก็บไฟล์',rows:folders.map(([n])=>({n,d:'โฟลเดอร์จัดเก็บข้อมูล'})),link:'https://drive.google.com'},{n:'Google Docs',hint:'เอกสาร',rows:null,link:'https://docs.google.com'},{n:'Google Slides',hint:'งานนำเสนอ',rows:null,link:'https://slides.google.com'},{n:'Google Forms',hint:'แบบฟอร์ม',rows:null,link:'https://forms.google.com'}];

window.handoverCategories=cats;
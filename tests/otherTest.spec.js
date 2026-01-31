
import { test, expect } from '@playwright/test';

test('Pos_Fun_0002',async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  const inputBox = page.locator('textarea');
  const outputBox = page.locator('div.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

  await inputBox.fill('oyaa heta gedhara yanavadha?');
 
  await expect(outputBox).toContainText('ඔයා හෙට ගෙදර යනවද?');
  
});

test('Pos_Fun_0003',async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  const inputBox = page.locator('textarea');
  const outputBox = page.locator('div.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

  await inputBox.fill('oyaa Thursday english lectures enavanam msg ekak dhanna .ehema unoth mamath ennam');
 
  await expect(outputBox).toContainText('ඔයා Thursday english lectures එනවනම් ම්ස්ග් එකක්දන්න .එහෙම උනොත් මමත් එන්නම්. ');
  
});

test('Pos_Fun_0004',async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  const inputBox = page.locator('textarea');
  const outputBox = page.locator('div.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

  await inputBox.fill('research topic ekak select karagenadha inne oyaa.mata kalin idhanma podi idea ekak thibba ethics side eken karanna ,mama oyaata kivve ara last week ekee .oyaa mokadha hithanne ee idea eka kohomadha?');
  
  await expect(outputBox).toContainText('research topic එකක් select කරගෙනද ඉන්නේ ඔයා.මට කලින් ඉදන්ම පොඩි idea එකක් තිබ්බා ethics side එකෙන් කරන්න ,මම ඔයාට කිව්වේ අර last week එකේ .ඔයා මොකද හිතන්නෙඒ idea එක කොහොමද?');
  
});
test('Pos_Fun_0005',async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  const inputBox = page.locator('textarea');
  const outputBox = page.locator('div.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

  await inputBox.fill('heta enavanam msg ekak dhalaa enna .mama udhe town ekata yanava ');
 
  await expect(outputBox).toContainText('හෙට එනවනම් ම්ස්ග් එකක් දාල එන්න .මම උදෙ town එකට යනව');
  
});

test('Pos_Fun_0006',async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  const inputBox = page.locator('textarea');
  const outputBox = page.locator('div.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

  await inputBox.fill('oyaa heta envanam ara novel eka aragena enna');
 
  await expect(outputBox).toContainText('ඔයා හෙට එනවනම් අර novel එක අරගෙන එන්න');
  
});

test('Pos_Fun_0007',async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  const inputBox = page.locator('textarea');
  const outputBox = page.locator('div.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

  await inputBox.fill('eyaa mata rs.5000 gevanna thiyenavaa . ');
  
  await expect(outputBox).toContainText('එයා මට rs.5000 ගෙවන්න තියෙනවා . ');
  
});

test('Pos_Fun_0008',async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  const inputBox = page.locator('textarea');
  const outputBox = page.locator('div.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

  await inputBox.fill('karunaakarala oyaata oyage assignment part eka iwara karanna puluvandha ?');
 
  await expect(outputBox).toContainText('කරුනාකරල ඔයාට ඔයගෙ assignment part එක ඉවර කරන්න පුලුවන්ද ');
  
});

test('Pos_Fun_0009',async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  const inputBox = page.locator('textarea');
  const outputBox = page.locator('div.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

  await inputBox.fill('adha mata meeting ekata yanakota ape iscole eke yaluwek hambauna .eya kiwwa oyawa dhannawa kiyala .oyala giypu science panthiyata kivva eyath giye ');
 
  await expect(outputBox).toContainText('අද මට meeting එකට යනකොට ape ඉස්කෝලෙ eke යලුවෙක් හම්බෞන .එය කිව්ව ඔයව දන්නව කියල .ඔයල ගියපු science පන්තියට කිව්ව එයත් ගියෙ');
  
});

test('Pos_Fun_0010',async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  const inputBox = page.locator('textarea');
  const outputBox = page.locator('div.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

  await inputBox.fill('enakota mata msg ekak dhanna ethkota mama parata ennam oyaawa ganna eeta passe api dennatama ekata resturant ekata yanna puluwan nathnm apita bank ekata yanna parakku wenawa ');
  
  await expect(outputBox).toContainText('එනකොට මට ම්ස්ග් එකක් දන්න එතකොට මම පාරට එන්නම් ඔයාව ගන්න ඊට පස්සේ අපි දෙන්නටම එකට resturant එකට යන්න පුලුවන් නැත්නම් අපිට bank එකට යන්න පරක්කු වෙනවා ');
  
});

test('Pos_Fun_0011',async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  const inputBox = page.locator('textarea');
  const outputBox = page.locator('div.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

  await inputBox.fill('iiye thibuna workshop eka gaena mokadha hithenne.podi velavak unata thibune eeka godak vaedhagath neda habai');
  
  await expect(outputBox).toContainText('ඊයේ තිබුන workshop එක ගැන මොකද හිතෙන්නේ.පොඩි වෙලාවක් උනාට තිබුනෙ ඒක ගොඩක් වැදගත් නේද හැබැයි');
  
});

test('Pos_Fun_0012',async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  const inputBox = page.locator('textarea');
  const outputBox = page.locator('div.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

  await inputBox.fill('heta kaveeshage birthday eka thiyenava .ithin api suprice party ekak lasthi karanna haduve .habai heta ude idan lectures thiyena nisaa apita eeka heta karanna venne na .eeka nisaa api eka Wednesday karanna plan karamu nedha ?oyata ok nedha eeka nathnam apita vena dhavasak nane .oya anith dhennatath msg ekak dhaala ee gana kiyanawadha mage laga e dhennage phone numbers na  .nathnm apita meeka hariyata plan karagnna venne na ehnam heta meet wela mee gana kathaa karamu .bye.');
 
  await expect(outputBox).toContainText('හෙට kaveeshage birthday  එක තියෙනවා .ඉතින් අපි suprice party  එකක් ලැස්ති කරන්න හැදුවෙ .හැබැයි හෙට උදේ ඉදන් lectures තියෙන නිසා අපිට ඒක හෙට කරන්න වෙන්නෙ නෑ .ඒක නිසා අපි ඒක wednesday කරන්න plan කරමු නේද ?ඔයාට ok නේද ඒක නැත්නම් අපිට වෙන දවසක් නෑනේ ඔයා අනිත් දෙන්නටත් එකක් දාලා ඒ ගැන කියනවද මගේ ලග ඒ දෙන්නගෙ phone numbers නෑ.නැත්නම් අපිට මේක හරියට කරගන්න වෙන්නෙ නෑ එහෙනම් හෙට meet වෙලාමේ ගැන කතා කරමු.');
  
});

test('Pos_Fun_0013',async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  const iputBox = page.locator('textarea');
  const outputBox = page.locator('div.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

  await inputBox.fill('labana sathiye apee department eken function ekak organize karanava kivva .eekata ekkenkgen 1500 k wage ganna thama eyala budje ekath ekka decide karala thinne .ithin eeka oyalage year eke lamainta prashnayak na nedha ? .ehema prashnayak thiyenam batch rep ta inform karanna .');
 
  await expect(outputBox).toContainText('ලබන සතියෙ අපේ department එකෙන් function එකක් organize කරනව කිව්වා .ඒකට එක්කෙන්ක්ගෙන් 1500 ක් වගෙ ගන්නතම එයල බුඩ්ජෙට් එකත් එක්ක decide කරලතින්නෙ .ඉතින් ඒක ඔයලගෙ year eke ලමයින්ටප්‍ ප්‍රශ්නයක් න නේද ? .එහෙම ප්‍රශ්නයක් තියෙනම්batch රෙප් ට inform කරන්න .');
  
});

test('Pos_Fun_0014',async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  const inputBox = page.locator('textarea');
  const outputBox = page.locator('div.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

  await inputBox.fill('madamge labana sathiye lecture eka cancel karanava kiyala adha department eken kivvaa .');
  
  await expect(outputBox).toContainText('මැඩම්ගෙ ලබන සතියෙ lecture එක cancel කරනවකියල අද department එකෙන් කිව්වා .');
  
});

test('Pos_Fun_0015',async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  const inputBox = page.locator('textarea');
  const outputBox = page.locator('div.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

  await inputBox.fill('next week ekee apee final exam patan gannawa kiyala notice ekakdhaalaa course web eke .');
 
  await expect(outputBox).toContainText('next week එකේ අපේ final exam පටන් ගන්නව කියල notice එකක් දාලා course web eke .');
  
});


test('Pos_Fun_0016',async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  const inputBox = page.locator('textarea');
  const outputBox = page.locator('div.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

  await inputBox.fill('mee apee akkalaa labana mase rata idhan enava kivva.eyaa ahanava monavadha genna oone kiyala .saamanyen e ratee monavadha genna ganna puluvan hodha dheval thiyenne ');
  
  await expect(outputBox).toContainText('mee apee akkalaa labana mase rata idhan enava kivva.eyaa ahanava monavadha genna oone kiyala .saamanyen e ratee monavadha genna ganna puluvan hodha dheval thiyenne ');
  
});

test('Pos_Fun_0017',async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  const inputBox = page.locator('textarea');
  const outputBox = page.locator('div.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

  await inputBox.fill('oyaa dhipu gift Ekata tnx .eeka godak lassanai .');
  
  await expect(outputBox).toContainText('ඔයා දිපු gift එකට ට්නx .ඒක ගොඩක් ලස්සනෛ .');
  
});

test('Pos_Fun_0018',async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  const inputBox = page.locator('textarea');
  const outputBox = page.locator('div.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

  await inputBox.fill('oyaata ikmanata sanipa vevi !okkoma hodhin sidhdha venava baya venna epaa');
  
  await expect(outputBox).toContainText('ඔයාට ඉක්මනට සනිප වෙවි !ඔක්කොම හොදින් සිද්දවෙනව බය වෙන්න එපා');
  
});

test('Pos_Fun_0019',async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  const inputBox = page.locator('textarea');
  const outputBox = page.locator('div.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

  await inputBox.fill('api havasata film ekak balanna yanavaa saha dinner ekata yanavaa ');
 
  await expect(outputBox).toContainText('අපි හවසට film එකක් බලන්න යනවා සහ dinner එකට යනවා');
  
});


test('Pos_Fun_0020',async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  const inputBox = page.locator('textarea');
  const outputBox = page.locator('div.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

  await inputBox.fill('oya hodhin innava nedha ?.ronal kivva oyata mokakdha prashnayak unaa kiyalaa.everything is okay ne ? ee gaena vadiya hithanna epaa .mokak hari uvamanavak nam call ekak dhenna');
  
  await expect(outputBox).toContainText('ඔය හොදින් ඉන්නව නේද ?.රොනල් කිව්ව ඔයටමොකක්ද ප්‍රශ්නයක් උනා කියලා.everything is okay නේ ? ඒ ගැන වැඩිය  හිතන්න එපා .මොකක් හරි උවමනවක් නම්call එකක් දෙන්න');
  
});


test('Pos_Fun_0021',async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  const inputBox = page.locator('textarea');
  const outputBox = page.locator('div.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

  await inputBox.fill('ee building eka gannavanam  maasa 3 ka key money illanava .bro saamanyen apita me velave echchara gaanak dhenna baeene .eka nisa api e wade atha arimu nedha?api vena thanak balamu ');

  await expect(outputBox).toContainText('ඒ building එක ගන්නවනම්  මාස 3 ක key money ඉල්ලනව .bro සාමන්යෙන් අපිට මෙ වෙලවෙ එච්චර ගානක් දෙන්න බෑනේ .එක නිස අපි එ වැඩේ අත අරිමු නේද?අපි වෙන තනක් බලමු ');
  
});


test('Pos_Fun_0022',async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  const inputBox = page.locator('textarea');
  const outputBox = page.locator('div.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

  await inputBox.fill('mee arayaa mata msg ekak dhaalaa tnx karala .man e msg eka open karee nae. ');
  
  await expect(outputBox).toContainText('මේ අරයා මට ම්ස්ග් එකක් දාලා ට්නx කරලා .මන් ඒ ම්ස්ග් එක open කරේ නෑ. ');

  
});


test('Pos_Fun_0023',async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  const inputBox = page.locator('textarea');
  const outputBox = page.locator('div.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

  await inputBox.fill('fr mata meeka dhakkahama aththatama eyava mathak unaa .eyaa thamai oya vage funny vaeda karanne .anthimedhi api thamai hamadhama banum ahanna oone .eyatanam ithinkohomath baninne naene . ');
  
  await expect(outputBox).toContainText('fr මට මේක දැක්කහම ඇත්‍තටම එයව මතක් උනා .එයා තමෛ ඔය වගෙ funny වැඩ  කරන්නේ .අන්තිමෙදි අපි තමෛ හැමදම බැනුම් අහන්න ඕනෙ එයටනම් ඉතින් කොහොමත් බනින්නෙ නෑනෙ . ');
  
});


test('Pos_Fun_0024',async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  const inputBox = page.locator('textarea');
  const outputBox = page.locator('div.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

  await inputBox.fill('oyaa birthday party ekata yanavadha ?eeka thiyenne weekend ekelu .eeth mata nam yanna wena ekak na .ape family eke aya edhata family trip ekak yanna katha karagena .oyaa yanawanam eyaata kiyanna puluwandha mee gana .mage laga eyage contact na');
  
  await expect(outputBox).toContainText('ඔයා birthday party එකට යනවද ?ඒක තියෙන්නෙ weekend එකෙලු .ඒත් මට නම් යන්න වෙන එකක් නෑ .ape family eke අය එදාට family trip එකක් යන්න කතකරගෙන .ඔයා යනවනම් එයාට කියන්න පුලුවන්ද මේගැන .mage ලග එයගෙ contact නෑ');
  
});


test('Pos_Fun_0025',async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  const inputBox = page.locator('textarea');
  const outputBox = page.locator('div.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

  await inputBox.fill('programme eka dhaen start karanna hadhanne .oyata puluvandha snacks tika around 9.30 vage venakota genath dhenna ?dhaen mata methanin eliyata enna vidhiyak nae .iilagata mage speech eka karanna thiyenne.anika methana evanna puluvan kauruth naehae .please oyata puluvan nam loku udhauvak naethnam loku prashnayak venne');
 
  await expect(outputBox).toContainText('programme එක දැන් start කරන්න හදන්නෙ .ඔයට පුලුවන්ද snacks ටික around 9.30 වගෙ වෙනකොට ගෙනත් දෙන්න ?දැන් මට මෙතනින් එලියට එන්න විදියක් නෑ ඊලගට මගේ speech එක කරන්න තියෙන්නෙ.අනික මෙතන එවන්න පුලුවන් කෞරුත් නැහැ .please ඔයට පුලුවන් නම් ලොකු උදව්වක් නැත්නම් ලොකු ප්‍රශ්නයක් වෙන්නෙ');
  
});


test('Pos_Fun_0026',async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  const inputBox = page.locator('textarea');
  const outputBox = page.locator('div.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

  await inputBox.fill('ee project eka karanna thiyenne group project ekak vidhiyata .eeka group eheka members 4k inna oonelu ');
 
  await expect(outputBox).toContainText('ඒ project එක කරන්න තියෙන්නෙ group project එකක් විදියට .ඒක group එහෙක members 4ක් ඉන්න ඕනෙලු ');
  
});


test('Pos_Fun_0027',async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  const inputBox = page.locator('textarea');
  const outputBox = page.locator('div.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

  await inputBox.fill('oyaata ikmanata sanipa vevi !okkoma hodhin sidhdha venavaa baya venna epaa');
  
  await expect(outputBox).toContainText('ඔයාට ඉක්මනට සනිප වෙවි !ඔක්කොම හොදින් සිද්දවෙනවා බය වෙන්න එපා');
  
});


test('Pos_Fun_0028',async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  const inputBox = page.locator('textarea');
  const outputBox = page.locator('div.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

  await inputBox.fill('oyaata ikmanata sanipa vevi !okkoma hodhin sidhdha venavaa baya venna epaa');

  await expect(outputBox).toContainText('ඔයාට ඉක්මනට සනිප වෙවි !ඔක්කොම හොදින් සිද්ද වෙනවා බය වෙන්න එපා');
  
});

test('Pos_Fun_0029',async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  const inputBox = page.locator('textarea');
  const outputBox = page.locator('div.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

  await inputBox.fill('oyaa birthday party ekata yanavadha ?eeka thiyenne weekend ekelu .eeth mata nam yanna wena ekak na .ape family eke aya edhata family trip ekak yanna katha karagena .oyaa yanawanam eyaata kiyanna puluwandha mee gana .mage laga eyage contact na');

  await expect(outputBox).toContainText('ඔයා birthday party එකට යනවද ?ඒක තියෙන්නෙ weekend එකෙලු .ඒත් මට නම් යන්න වෙන එකක් නෑ .ape family eke අය එදාට family trip එකක් යන්න කතකරගෙන .ඔයා යනවනම් එයාට කියන්න පුලුවන්ද මේගැන .mage ලග එයගෙ contact නෑ');
  
});

test('Pos_Fun_0030',async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  const inputBox = page.locator('textarea');
  const outputBox = page.locator('div.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

  await inputBox.fill('programme eka dhaen start karanna hadhanne .oyata puluvandha snacks tika around 9.30 vage venakota genath dhenna ?dhaen mata methanin eliyata enna vidiyak na .iilagata mage speech eka karanna thiyenne.anika methana evanna puluvan kauruth naeha .please oyata puluvan nam loku udhauvak naethnam loku prashnayak venne');

  await expect(outputBox).toContainText('programme එක දැන් start කරන්න හදන්නෙ .ඔයට පුලුවන්ද snacks ටික around 9.30 වගෙ වෙනකොට ගෙනත් දෙන්න ?ඩැන් මට මෙතනින් එලියට එන්න විඩියක් ඊලගට mage speech එක කරන්න තියෙන්නෙ.අනික මෙතන එවන්න පුලුවන් කෞරුත් නැහ .please ඔයට පුලුවන් නම් ලොකු උදව්වක් නැත්නම් ලොකු ප්‍රශ්නයක් වෙන්නෙ');
  
});

test('Pos_Fun_0031',async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  const inputBox = page.locator('textarea');
  const outputBox = page.locator('div.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

  await inputBox.fill('ee project eka karanna thiyenne group project ekak vidhiyata .eka group eheka membersla 4k inna onelu ');

  await expect(outputBox).toContainText('ඒ project එක කරන්න තියෙන්නෙ group project එකක් විඩියට .එක group එහෙක මෙම්බෙර්ස්ල 4ක් ඉන්න ඔනෙලු ');
  
});

test('Pos_Fun_0032',async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  const inputBox = page.locator('textarea');
  const outputBox = page.locator('div.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50');

  await inputBox.fill('mata asap msgekak dhanna I goto meeting.');

  await expect(outputBox).toContainText('මට ඉක්මනට ම්ස්ග් එකක් දාන්න මම meeting එකට යනවා.');
  
});


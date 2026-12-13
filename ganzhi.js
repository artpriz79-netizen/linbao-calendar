/* Linbao Bifa — continuous sexagenary day count (civil Gregorian date).
   Anchor: 2000-01-07 = 甲子. Equivalent to (JDN + 49) mod 60. */
(function(root){
'use strict';
const DAY=86400000, anchor=Date.UTC(2000,0,7), mod=(n,m)=>((n%m)+m)%m;
const stems='甲乙丙丁戊己庚辛壬癸', branches='子丑寅卯辰巳午未申酉戌亥';
const sn=[['цзя','и','бин','дин','у','цзи','гэн','синь','жэнь','гуй'],['цзя','і','бін','дін','у','цзі','ґен','сінь','жень','ґуй'],['Jiǎ','Yǐ','Bǐng','Dīng','Wù','Jǐ','Gēng','Xīn','Rén','Guǐ']];
const bn=[['цзы','чоу','инь','мао','чэнь','сы','у','вэй','шэнь','ю','сюй','хай'],['цзи','чоу','інь','мао','чень','си','у','вей','шень','ю','сюй','хай'],['Zǐ','Chǒu','Yín','Mǎo','Chén','Sì','Wǔ','Wèi','Shēn','Yǒu','Xū','Hài']];
const elements=[['Дерево','Огонь','Земля','Металл','Вода'],['Дерево','Вогонь','Земля','Метал','Вода'],['Wood','Fire','Earth','Metal','Water'],['Holz','Feuer','Erde','Metall','Wasser'],['Madera','Fuego','Tierra','Metal','Agua'],['Bois','Feu','Terre','Métal','Eau']];
const animals=[['Крыса','Бык','Тигр','Кролик','Дракон','Змея','Лошадь','Коза','Обезьяна','Петух','Собака','Свинья'],['Щур','Бик','Тигр','Кролик','Дракон','Змія','Кінь','Коза','Мавпа','Півень','Собака','Свиня'],['Rat','Ox','Tiger','Rabbit','Dragon','Snake','Horse','Goat','Monkey','Rooster','Dog','Pig'],['Ratte','Büffel','Tiger','Hase','Drache','Schlange','Pferd','Ziege','Affe','Hahn','Hund','Schwein'],['Rata','Buey','Tigre','Conejo','Dragón','Serpiente','Caballo','Cabra','Mono','Gallo','Perro','Cerdo'],['Rat','Bœuf','Tigre','Lapin','Dragon','Serpent','Cheval','Chèvre','Singe','Coq','Chien','Cochon']];
const polar=[['ян','инь'],['ян','інь'],['yang','yin'],['Yang','Yin'],['yang','yin'],['yang','yin']];
const be=[4,2,0,0,2,1,1,2,3,3,2,4];
function date(y,m,d){const t=new Date(0);t.setUTCFullYear(y,m-1,d);return t.getTime()}
function parse(s){const a=/^(-?\d{4,5})-(\d{2})-(\d{2})$/.exec(String(s).trim());if(!a)return NaN;let y=+a[1],m=+a[2],d=+a[3];if(y < -9999||y>9999||m<1||m>12||d<1||d>31)return NaN;let t=date(y,m,d),v=new Date(t);return v.getUTCFullYear()===y&&v.getUTCMonth()===m-1&&v.getUTCDate()===d?t:NaN}
function iso(t){const d=new Date(t),y=d.getUTCFullYear();return (y<0?'-':'')+String(Math.abs(y)).padStart(4,'0')+'-'+String(d.getUTCMonth()+1).padStart(2,'0')+'-'+String(d.getUTCDate()).padStart(2,'0')}
function index(t){return mod(Math.round((t-anchor)/DAY),60)}
function stem(i,l){l=l>=0&&l<6?l:2;return {glyph:stems[i],name:sn[Math.min(l,2)][i],element:elements[l][Math.floor(i/2)],polarity:polar[l][i%2]}}
function branch(i,l){l=l>=0&&l<6?l:2;return {glyph:branches[i],name:bn[Math.min(l,2)][i],element:elements[l][be[i]],polarity:polar[l][i%2],animal:animals[l][i]}}
function info(i,l){i=mod(i,60);let s=stem(i%10,l),b=branch(i%12,l);return {i,stem:s,branch:b,glyph:s.glyph+b.glyph,name:s.name+'-'+b.name}}
function label(i,l){let x=info(i,l);return x.glyph+' · '+x.name+' ('+x.stem.element+' '+x.stem.polarity+' / '+x.branch.animal+')'}
function search(y,s=-1,b=-1,i=-1){let start=date(y,1,1),end=date(y+1,1,1),out=[];for(let t=start;t<end;t+=DAY){let n=index(t);if((s<0||n%10===s)&&(b<0||n%12===b)&&(i<0||n===i))out.push(t)}return out}
root.Ganzhi={DAY,anchor,mod,date,parse,iso,index,stem,branch,info,label,search};
})(globalThis);

const toggle = document.querySelector('.toggle');
const menu = document.querySelector('.menu');
function showMenu(open) {
  menu.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? 'Закрити' : 'Меню';
}
toggle.addEventListener('click', () => showMenu(!menu.classList.contains('open')));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('open')) {
    showMenu(false);
    toggle.focus();
  }
});
document.addEventListener('click', e => {
  if (!e.target.closest('.top')) showMenu(false);
});
document.documentElement.classList.add('js');
document.querySelectorAll('[data-print]').forEach(button => {
  button.hidden = false;
  button.addEventListener('click', () => window.print());
});
const facts = [
  'Один байт містить 8 бітів. З них можна скласти 256 різних комбінацій.',
  'Колір на екрані можна задати трьома числами RGB. Поєднання 255, 255, 0 дає жовтий.',
  'Двійковий запис числа 10 має вигляд 1010. Це сума 8 і 2.',
  'У Scratch повний оберт спрайта становить 360°. Чотири повороти на 90° повертають його до початкового напрямку.',
  'У Python результатом виразу 17 % 5 буде 2. Оператор % знаходить остачу від ділення.'
];
const fact = document.querySelector('#fact');
if (fact) {
  const now = new Date();
  let index = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000) % facts.length;
  const next = document.querySelector('#nextFact');
  fact.textContent = facts[index];
  next.hidden = false;
  next.addEventListener('click', () => { index = (index + 1) % facts.length; fact.textContent = facts[index]; });
}

const groups = {
  'school-info':'Відомості про практику', 'school-lessons':'Плани-конспекти уроків',
  'school-analysis':'Аналіз занять', 'school-ktp':'Мої календарні плани',
  'school-events':'Виховні заходи', 'school-reports':'Звітні документи',
  'school-other':'Додаткові матеріали практики', 'school-photos':'Додаткові фото',
  reports:'Додаткові звітні роботи',prep:'Підготовка до практики',vocational:'Матеріали практики у ЗПО', college:'Матеріали практики у ЗФПО',
  general:'Мої навчальні матеріали', teachers:'Методичні розробки', parents:'Матеріали для батьків',
  books:'Додаткові підручники', ktp:'Мої календарні плани', programs:'Навчальні програми',
  projects:'Роботи учнів', olympiads:'Конкурси та змагання', news:'Оголошення', about:'Портфоліо'
};
for (let i=5;i<=11;i++) groups['grade'+i]='Матеріали для '+i+' класу';
function node(tag,text,cls) {
  const el=document.createElement(tag);
  if (text) el.textContent=text;
  if (cls) el.className=cls;
  return el;
}
function addMaterials(slot,id) {
  const items=(window.siteMaterials || []).filter(x=>x.group===id);
  if (!items.length) return;
  const section=node('section');
  section.append(node('h2',groups[id]));
  const grid=node('div',null,'grid');
  for (const item of items) {
    const local=/^documents\/[a-zA-Z0-9_.-]+$/.test(item.url);
    const href=local ? document.body.dataset.root+item.url : /^https:\/\//i.test(item.url) ? item.url : '';
    const card=node(href?'a':'article',null,'card');
    if (href) card.href=href;
    if (local && /\.(png|jpe?g|webp)$/i.test(href)) {
      const img=node('img'); img.src=href; img.alt=item.title; img.loading='lazy'; card.append(img);
    }
    card.append(node('h3',item.title));
    if (item.description) card.append(node('p',item.description));
    if (href) card.append(node('span',local?'Відкрити файл · '+href.split('.').pop().toUpperCase():'Відкрити матеріал','go'));
    grid.append(card);
  }
  section.append(grid); slot.append(section); slot.hidden=false;
  document.querySelectorAll('[data-empty="'+id+'"]').forEach(el=>el.hidden=true);
}
document.querySelectorAll('[data-sections]').forEach(slot=>{
  for (const id of slot.dataset.sections.split(',')) addMaterials(slot,id);
});

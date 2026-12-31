// SPDX-License-Identifier: MPL-2.0
import {translationPrompt, translationSteps, memo} from './translation-text.js';

const lang=document.documentElement.lang;
const local=(fi,en)=>lang==='fi'?fi:en;
const get=id=>document.getElementById(id);
const show=(id,yes=true)=>get(id).hidden=!yes;
const value=id=>get(id).value.trim();
const checking=()=>get('settings').querySelector('[value="check"]').checked;
const choices=[...get('settings').querySelectorAll('input[type="checkbox"]')];
const selected=()=>Object.fromEntries(choices.map(box=>[box.id,box.checked]));
const language=id=>value(id)==='other'?value(id+'Other'):value(id);
let generated='', lastCopyButton;
function text(id,message){get(id).textContent=message}
function list(id,items){
  get(id).replaceChildren(...items.map(item=>{
    const row=document.createElement('li');
    row.textContent=item;
    return row;
  }));
}

function update(){
  const check=checking();
  for(const id of ['src','dst']){
    const other=value(id)==='other', field=get(id+'Other');
    show(id+'Label',other);
    field.hidden=field.disabled=!other;
    field.required=other;
  }
  text('modeNote',check
    ?local('Tekoälyä pyydetään etsimään merkityserot, puuttuvat kohdat ja lisäykset.', 'The prompt asks the AI to look for changes in meaning, omissions and additions.')
    :local('Tekoälyä pyydetään kääntämään teksti ja kertomaan erikseen, mistä käännösratkaisuista se on epävarma.', 'The prompt asks the AI to translate the text and list any choices it is unsure about separately.'));
  text('pairTip',check
    ?local('Anna samasta osasta sekä alkuteksti että käännös.', 'Provide the source text and translation of the same part.')
    :local('Anna tekoälylle vain käsiteltävän osan alkuteksti.', 'Give the AI only the source text for the current part.'));
  const count=choices.filter(box=>box.checked).length+Number(!!value('own'));
  text('selection',count===0
    ?local('Tekstilaji, sanasto, pitkät tekstit ja omat toiveet','Text type, glossary, long texts and your own requests')
    :count===1?local('1 tarkennus valittu','1 option selected'):count+local(' tarkennusta valittu',' options selected'));
  show('forOther',get('other').checked);
  show('theologyNote',get('theology').checked);
  show('longGuide',get('long').checked);
  show('error',false);
  for(const field of get('settings').querySelectorAll('[aria-invalid]')){
    field.removeAttribute('aria-invalid');
    field.removeAttribute('aria-describedby');
  }
}
function fail(id,message){
  text('error',message);
  show('error');
  get(id).setAttribute('aria-invalid','true');
  get(id).setAttribute('aria-describedby','error');
  get(id).focus();
}
function selectBox(box){
  box.focus();
  box.select();
  box.setSelectionRange(0,box.value.length);
}
const manual=local('Teksti on valittu. Käytä laitteesi Kopioi-toimintoa.', 'Text selected. Use your device’s Copy command.');
async function copyText(content,button,status,box){
  status.textContent='';
  show('fallback',false);
  if(!content.trim()){
    status.textContent=local('Ohje on tyhjä. Kirjoita teksti tai palaa valintoihin.', 'The prompt is empty. Enter some text or go back to your choices.');
    return;
  }
  try{
    if(navigator.clipboard?.writeText){
      await navigator.clipboard.writeText(content);
    }else{
      // Older browsers may support only the selection-based copy command.
      if(!box){
        button.parentElement.after(get('fallback'));
        show('fallback');
        get('fallbackText').value=content;
      }
      selectBox(box||get('fallbackText'));
      if(!document.execCommand('copy'))throw new Error('Manual copy needed');
      show('fallback',false);
      button.focus();
    }
    status.textContent=box
      ?local('Ohje kopioitu. Liitä se nyt tekoälypalvelun viestikenttään.', 'Prompt copied. Paste it into the AI chat now.')
      :local('Kopioitu. Liitä teksti tekoälyn kanssa käymääsi keskusteluun.', 'Copied. Paste the text into your AI chat.');
  }catch{
    if(!box){
      lastCopyButton=button;
      button.parentElement.after(get('fallback'));
      show('fallback');
      box=get('fallbackText');
      box.value=content;
    }
    selectBox(box);
    status.textContent=manual;
  }
}
function copyCard(parent,content,label){
  const card=document.createElement('div'), p=document.createElement('p');
  const button=document.createElement('button'), status=document.createElement('span');
  card.className='tr-card';
  p.textContent=content;
  button.type='button';
  button.className='tr-link';
  button.textContent=label;
  button.setAttribute('aria-label',label+' – '+content.split('.')[0]);
  status.setAttribute('role','status');
  button.addEventListener('click',()=>copyText(content,button,status));
  card.append(p,button,status);
  get(parent).append(card);
}

function instructions(s){
  const {check,example}=s;
  const {steps,paste,review,questions}=translationSteps(lang,s);
  const title=check?local('Tarkistusohje on valmis','Your prompt for checking a translation is ready')
    :local('Käännösohje on valmis','Your translation prompt is ready');
  text('outTitle',example?local('Psalmi 115:3','Psalm 115:3'):title);
  const personal=s.own||(s.other&&s.customGenre);
  show('outNotice',example||!!personal);
  show('examples',example);
  show('draftBlock',example&&check);
  show('answer',example);
  if(example){
    text('outNotice',(check
      ?local('Pyydä tekoälyä vertaamaan suomennosta hepreankieliseen jakeeseen.', 'Ask the AI to compare the English translation with the Hebrew verse.')
      :local('Pyydä tekoälyltä suomennos hepreankielisestä jakeesta.', 'Ask the AI to translate the Hebrew verse into English.'))+
      local(' Ohje sisältää valmiin esimerkin ja valitsemasi tarkennukset.', ' The prompt includes the example and any options you selected.'));
    text('compareIntro',check
      ?local('Vertaa saamaasi arviota näihin suomennoksiin. Mitä tekoäly ehdotti korjattavaksi ja miksi?', 'Compare the AI’s comments with these translations. What did it suggest correcting, and why?')
      :local('Vertaa saamaasi suomennosta näihin kahteen. Missä kohdin sama ajatus on ilmaistu eri tavoin?', 'Compare the translation you received with these two. Where do they express the same idea in different words?'));
    text('actionTitle',check?local('Voi tehdä vai tekee?','Can do or does?')
      :local('Mitä jakeessa sanotaan tekemisestä?', 'What does the verse say about action?'));
    show('actionCheck',check);
    show('actionTranslation',!check);
    text('assessment',check
      ?local('Huomasiko tekoäly sanan ”voi” vaikutuksen? Entä pitikö se muotoa ”taivaassa” virheenä?', 'Did the AI notice the effect of “can”? Did it treat “in heaven” as a mistake?')
      :local('Millä tavoin tekoälyn sanavalinta vaikutti siihen, mitä ymmärsit jakeen sanovan?', 'How did the AI’s choice of words affect your understanding of the verse?'));
  }
  if(!example)text('outNotice','');
  if(personal){
    get('outNotice').append((example?' ':'')+local(
      'Ohjeeseen sisältyvät myös itse kirjoittamasi tarkennukset. Tarkista ennen lähettämistä, että voit jakaa ne palvelun kanssa.',
      'The prompt also includes the details you typed. Before sending it, check that you can share them with the service.'));
  }
  list('steps',steps);
  get('howto').querySelector('summary').textContent=example
    ?local('Miten kopioin ja liitän esimerkin?','How do I copy and paste the example?')
    :local('Miten kopioin ja liitän tekstit?','How do I copy and paste the texts?');
  list('pasteSteps',paste);
  show('template',!example);
  show('translated',check);
  show('earlyTip',!example);
  text('reviewTitle',check?local('Näin arvioit korjausehdotusta','How to assess a suggested correction')
    :local('Näin arvioit raakakäännöstä','How to assess a draft translation'));
  list('review',review);
  get('questions').replaceChildren();
  for(const question of questions)copyCard('questions',question,local('Kopioi kysymys','Copy question'));
  text('safety',example
    ?local('Jaeviite, sananselitykset ja vertailukäännökset jäävät tälle sivulle. Tekoälylle kopioidaan vain ohjekentän teksti.', 'The verse reference, word meanings and comparison translations stay on this page. Only the text in the prompt box is copied.')
    :local('Tekoäly voi erehtyä. Tarkista tulos itse alkutekstistä ennen kuin käytät sitä.', 'AI can make mistakes. Check the result against the source text before using it.'));
}

function switchView(settings){
  const result=!!settings;
  for(const id of ['after','howto','findAI','longGuide','translit','gloss','source'])get(id).open=false;
  get(result?'findThere':'findHere').append(get('findAI'));
  get(result?'longAfter':'longBefore').append(get('longGuide'));
  // Keep the manual copy box alive when the follow-up questions are replaced.
  show('fallback',false);
  get('result').after(get('fallback'));
  get('fallbackText').value='';
  text('copied','');
  get('memo').querySelector('[role=status]').textContent='';
  show('warn',false);
  show('result',result);
  show('start',!result);
  show('intro',!result);
  if(result)instructions(settings);
  else update();
  const heading=get(result?'outTitle':'title');
  heading.focus({preventScroll:true});
  if(result)get('back').scrollIntoView({block:'start'});
  else if(heading.getBoundingClientRect().bottom>innerHeight)heading.scrollIntoView({block:'start'});
  else window.scrollTo(0,0);
}
function generate(example){
  const source=language('src'),target=language('dst');
  if(!example){
    if(!source||!target)return fail(!source?'srcOther':'dstOther',local('Kirjoita haluamasi kieli.','Enter the language you want.'));
    if(source.toLocaleLowerCase(lang)===target.toLocaleLowerCase(lang)){
      return fail(value('dst')==='other'?'dstOther':'dst',local('Valitse eri kielet alkutekstille ja käännökselle.', 'Choose different source and target languages.'));
    }
  }
  const settings={...selected(),check:checking(),example,source,target,own:value('own'),customGenre:value('customGenre')};
  generated=translationPrompt(lang,settings);
  get('prompt').value=generated;
  switchView(settings);
  get('prompt').scrollTop=0;
}

get('settings').addEventListener('input',update);
get('settings').addEventListener('change',update);
get('settings').addEventListener('keydown',event=>{
  if(event.key==='Enter'&&!event.isComposing&&event.target.matches('input[type=text]')){
    event.preventDefault();
    generate(false);
  }
});
get('generate').addEventListener('click',()=>generate(false));
get('try').addEventListener('click',()=>generate(true));
get('back').addEventListener('click',()=>{
  if(get('prompt').value===generated)return switchView(false);
  show('warn');
  get('stay').focus();
});
get('stay').addEventListener('click',()=>{
  show('warn',false);
  get('prompt').focus();
});
get('discard').addEventListener('click',()=>switchView(false));
get('prompt').addEventListener('input',()=>text('copied',''));
get('selectAll').addEventListener('click',()=>{
  selectBox(get('prompt'));
  text('copied',manual);
});
get('copy').addEventListener('click',()=>copyText(get('prompt').value,get('copy'),get('copied'),get('prompt')));
get('closeFallback').addEventListener('click',()=>{
  show('fallback',false);
  lastCopyButton?.focus();
});
copyCard('memo',memo[lang],local('Kopioi muistiopyyntö','Copy request for notes'));
update();
show('manual',false);
show('start');

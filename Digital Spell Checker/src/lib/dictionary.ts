const ENGLISH_DICTIONARY: string[] = [
  // A
  'a','abandon','ability','able','about','above','abroad','absence','absolute','accept','access',
  'accident','accurate','achieve','across','act','action','active','actual','add','address',
  'administration','admit','adult','advance','advice','affect','afford','after','again','age',
  'agency','agent','ago','agree','agreement','ahead','aid','aim','air','allow','already',
  'also','although','always','among','an','analysis','and','animal','another','answer',
  'any','anyone','anything','anyway','apply','approach','area','argue','around','ask',
  'at','attempt','attend','authority','available','average','avoid','aware','away',
  'academic','account','accurate','achievement','acknowledge','acquire','actually','add',
  'additional','adjust','admit','adopt','advantage','afternoon','ahead','algebra','algorithm',
  'align','allocate','almost','along','already','also','amazing','among','amount','analyze',
  'annual','appear','appreciate','appropriate','article','assume','assure','attention',
  'attribute','audience','author','automatic','autumn','award','awesome','awful',
  // B
  'back','bad','balance','based','basis','become','before','begin','behavior','behind',
  'belief','believe','benefit','better','between','beyond','big','body','book','both',
  'break','bring','build','business','but','by','base','bird','beautiful','because',
  'been','begin','below','best','big','bit','black','blood','blue','board','born',
  'box','boy','break','bright','bring','broken','brother','brown','budget','build',
  // C
  'call','can','capital','care','case','cause','certain','change','character','charge',
  'check','child','children','choice','city','class','clean','clear','close','code',
  'college','come','community','company','complete','concern','condition','continue','control',
  'correct','cost','could','country','course','create','culture','current','cut','computer',
  'communication','complex','component','concept','consider','content','cover','critical',
  // D
  'dark','data','day','decide','decision','deep','define','degree','describe','design',
  'determine','develop','different','difficult','direction','discover','discuss','distance',
  'dog','down','draw','dream','drive','during','difficult','document','domain',
  // E
  'each','early','earth','easy','economy','effect','effort','eight','either','else',
  'end','energy','enjoy','enter','entire','environment','even','evening','event',
  'every','everyone','everything','example','exist','expect','experience','explain',
  'eye','education','element','enable','engine','enough','essential','estimate','evaluate',
  'evidence','examine','exceed','extend','extra',
  // F
  'face','fact','family','far','feel','field','find','fine','first','follow','force',
  'form','forward','free','friend','from','full','future','fail','fall','false',
  'feature','final','fire','five','flat','floor','focus','food','for','frame','function',
  // G
  'game','garden','general','give','goal','good','government','great','group','grow',
  'given','get','go','going','gone','growth','guide','global','generate','green',
  // H
  'hand','happen','hard','head','health','hear','high','him','his','hold','home',
  'hope','house','how','human','hundred','help','here','history','hit','hot',
  'however','huge','kind',
  // I
  'idea','identify','if','image','imagine','important','include','increase','individual',
  'information','instead','interest','into','its','itself','impact','improve','indeed',
  'industry','inside','integrate','item','input','install','interface','internal',
  // J
  'job','join','just','jump','justice',
  // K
  'keep','key','kid','know','knowledge','known',
  // L
  'land','language','large','last','lead','learn','least','leave','level','life',
  'light','line','list','little','local','long','look','love','law','lack','late',
  'letter','limit','link','live','loss','low',
  // M
  'make','man','many','matter','may','mean','measure','meet','member','might','mind',
  'model','money','month','move','music','must','machine','major','manage','market',
  'memory','miss','moment','more','morning','most','much','my',
  // N
  'name','national','nature','near','need','network','never','new','next','night',
  'note','nothing','number','natural','nearly','necessary','neither','normal','now',
  // O
  'occur','off','often','old','only','open','option','order','our','out','over','own',
  'object','other','outside','overall','obvious',
  // P
  'page','part','pattern','people','perhaps','period','person','place','plan','point',
  'policy','position','power','press','problem','process','produce','product','program',
  'project','provide','public','purpose','path','perform','physical','positive','possible',
  'practice','prepare','present','price','process','professional','property','protect',
  // Q
  'quality','question','quick','quite','query','quote',
  // R
  'rate','reach','real','reason','receive','record','red','reduce','remain','report',
  'require','research','resource','result','return','right','risk','role','run','range',
  'relate','remember','represent','response','review',
  // S
  'same','school','science','second','section','see','series','service','set','show',
  'side','since','small','some','sound','source','space','speak','specific','stand',
  'start','state','study','such','system','safe','save','send','sign','simple','six',
  'size','skill','social','solve','sort','south','step','still','strong','subject',
  'success','suggest','support','suppose','surface',
  // T
  'take','talk','task','technology','tell','ten','test','their','then','there','thing',
  'think','those','through','time','together','too','top','true','try','turn','table',
  'teach','team','term','text','that','them','therefore','this','thought','thousand',
  'today','total','toward','trade','treatment','tree','type',
  // U
  'under','use','used','user','until','understand','unique','unit','update','upon',
  // V
  'value','various','very','view','visit','voice','valid','version','video',
  // W
  'want','way','week','well','where','while','white','with','word','work','world',
  'would','write','wall','watch','water','what','which','whole','win','within','without',
  'woman','women','wonder','wrong',
  // Y
  'year','yes','yet','you','young','your',
  // Z
  'zero','zone',
  // Common technical terms
  'algorithm','array','binary','boolean','cache','class','client','compiler','component',
  'constant','data','database','debug','declaration','dependency','digital','directory',
  'document','driver','dynamic','element','encode','engine','error','event','exception',
  'execute','export','extension','fetch','field','filter','format','framework','function',
  'global','graphics','hardware','hash','heap','html','http','identifier','image',
  'implement','import','index','inherit','initialize','instance','integer','interface',
  'internet','iterate','javascript','json','kernel','library','logic','loop','method',
  'module','monitor','namespace','native','navigate','network','node','null','object',
  'operator','optimization','output','package','parameter','parse','password','path',
  'performance','permission','pipeline','pointer','process','processor','property',
  'protocol','query','queue','random','range','react','record','recursive','redirect',
  'reference','refactor','register','release','render','replace','request','require',
  'resolve','resource','response','runtime','schema','scope','script','search','security',
  'segment','serialize','server','session','setting','signal','socket','software','sort',
  'source','stack','statement','static','storage','string','structure','stylesheet',
  'synchronize','syntax','table','template','temporary','terminal','test','thread',
  'timestamp','token','transform','translate','trigger','type','unicode','unique','unit',
  'validate','variable','vector','version','virtual','visibility','volume','warning',
  'window','workflow','workspace','xml','yaml',
];

export default ENGLISH_DICTIONARY;

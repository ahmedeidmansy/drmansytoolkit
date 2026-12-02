// Visual-test helper: ?demo=<calc id>&lang=ar fills sample values. Not loaded by the site.
(function(){var p=new URLSearchParams(location.search);var d=p.get('demo');if(!d)return;
 if(p.get('lang')){document.documentElement.lang=p.get('lang');document.documentElement.dir=p.get('lang')==='ar'?'rtl':'ltr';}
 location.hash='#/calc/'+d;
 var vals={tlics:{morph:2,plc:3,neuro:3},sins:{loc:3,pain:3,lesion:2,align:4,collapse:3,post:3},mess:{isch:3,injury:3,shock:1,age:1},mirels:{site:3,pain:3,nature:3,size:2},kocher:{fever:1,nwb:1,esr:1}};
 setTimeout(function(){var v=vals[d]||{};for(var k in v){var e=document.getElementById(d+k);if(!e)continue;
  if(e.type==='checkbox'){e.checked=!!v[k];e.dispatchEvent(new Event('change'));}else{e.value=String(v[k]);e.dispatchEvent(new Event('change'));}}
  window.scrollTo(0,document.body.scrollHeight);},300);})();

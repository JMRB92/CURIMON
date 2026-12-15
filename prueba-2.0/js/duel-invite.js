import qrcode from './vendor/qrcode-generator.js';
import {isDuelCode} from './duel-spark.js?v=potencia2';

export function duelInvite(code,pageURL){
 if(!isDuelCode(code))throw Error('Invitación no válida.');
 const link=new URL(pageURL);
 link.search='?v=sala-rapida';
 link.hash='duelo='+code;
 return link.href;
}
export function duelInviteCode(input){
 const value=String(input??'').trim();
 if(isDuelCode(value.toLowerCase()))return value.toLowerCase();
 try {
  const url=new URL(value);
  if(!['https:','http:'].includes(url.protocol))return '';
  const token=new URLSearchParams(url.hash.slice(1)).get('duelo');
  return isDuelCode(token)?token:'';
 }catch{return '';}
}
export function duelQR(link){
 const code=qrcode(0,'M');
 code.addData(link,'Byte');
 code.make();
 return code.createSvgTag({cellSize:4,margin:16,scalable:true});
}

// Expand Android ETC1 blocks on WebGL implementations without native support.
const modifiers=[
 [2,8,-2,-8],[5,17,-5,-17],[9,29,-9,-29],[13,42,-13,-42],
 [18,60,-18,-60],[24,80,-24,-80],[33,106,-33,-106],[47,183,-47,-183]
];
const expand5=v=>(v<<3)|(v>>2);
export function decodeETC1(bytes,width,height){
 if(bytes.length!==Math.ceil(width/4)*Math.ceil(height/4)*8)throw Error('Invalid ETC1 block count');
 const pixels=new Uint8Array(width*height*4),base=new Int16Array(6);
 let offset=0;
 for(let y=0;y<height;y+=4)for(let x=0;x<width;x+=4,offset+=8){
  const flags=bytes[offset+3],flip=flags&1;
  for(let c=0;c<3;c++){
   const v=bytes[offset+c];
   if(flags&2){
    const first=v>>3,delta=(v&7)-(v&4?8:0);
    base[c]=expand5(first);base[c+3]=expand5(first+delta);
   }else{
    base[c]=(v>>4)*17;base[c+3]=(v&15)*17;
   }
  }
  const hi=bytes[offset+4]*256+bytes[offset+5],lo=bytes[offset+6]*256+bytes[offset+7];
  for(let j=0;j<4&&y+j<height;j++)for(let i=0;i<4&&x+i<width;i++){
   const second=(flip?j:i)>=2,table=second?(flags>>2)&7:flags>>5;
   const bit=i*4+j,change=modifiers[table][((hi>>bit)&1)*2+((lo>>bit)&1)];
   const target=((y+j)*width+x+i)*4;
   for(let c=0;c<3;c++)pixels[target+c]=Math.max(0,Math.min(255,base[(second?3:0)+c]+change));
   pixels[target+3]=255;
  }
 }
 return pixels;
}

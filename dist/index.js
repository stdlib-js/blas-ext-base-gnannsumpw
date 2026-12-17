"use strict";var R=function(e,i){return function(){try{return i||e((i={exports:{}}).exports,i),i.exports}catch(v){throw (i=0, v)}};};var z=R(function($,s){
var p=require('@stdlib/math-base-assert-is-nan/dist'),H=require('@stdlib/math-base-special-floor/dist'),J=128;function Z(e,i,v,g,n,q,w,y){var a,k,O,B,E,I,K,L,M,j,b,l,r,f;if(!(e<=0)){if(a=g,v===0){if(p(i[a]))return;n[q]+=i[a]*e,w[y]+=e;return}for(f=0;f<e&&(r=i[a],p(r)!==!1);f++)a+=v;if(f!==e){if(l=1,b=r,a+=v,f+=1,b===0)for(;f<e;f++){if(r=i[a],p(r)===!1){if(r!==0)break;b+=r,l+=1}a+=v}if(f===e){n[q]+=b,w[y]+=l;return}if(e-f<8){for(;f<e;f++)r=i[a],p(r)===!1&&(b+=r,l+=1),a+=v;n[q]+=b,w[y]+=l;return}if(e-f<=J){for(k=-0,O=-0,B=-0,E=-0,I=-0,K=-0,L=-0,M=-0,j=(e-f)%8;f<e-j;f+=8)r=i[a],p(r)===!1&&(k+=r,l+=1),a+=v,r=i[a],p(r)===!1&&(O+=r,l+=1),a+=v,r=i[a],p(r)===!1&&(B+=r,l+=1),a+=v,r=i[a],p(r)===!1&&(E+=r,l+=1),a+=v,r=i[a],p(r)===!1&&(I+=r,l+=1),a+=v,r=i[a],p(r)===!1&&(K+=r,l+=1),a+=v,r=i[a],p(r)===!1&&(L+=r,l+=1),a+=v,r=i[a],p(r)===!1&&(M+=r,l+=1),a+=v;for(b+=k+O+(B+E)+(I+K+(L+M));f<e;f++)r=i[a],p(r)===!1&&(b+=r,l+=1),a+=v;n[q]+=b,w[y]+=l;return}n[q]+=b,w[y]+=l,l=H((e-f)/2),l-=l%8,Z(l,i,v,a,n,q,w,y),Z(e-f-l,i,v,a+l*v,n,q,w,y)}}}s.exports=Z
});var h=R(function(c,A){
var P=z();function Q(e,i,v,g,n,q,w,y){n[q]=-0,w[y]=0,P(e,i,v,g,n,q,w,y),w[y]===0&&(n[q]=0)}A.exports=Q
});var F=R(function(u,D){
var T=require('@stdlib/strided-base-stride2offset/dist'),U=h();function V(e,i,v,g,n){U(e,i,v,T(e,v),g,0,n,0)}D.exports=V
});var W=require('@stdlib/utils-define-nonenumerable-read-only-property/dist'),Y=h(),G=F();W(G,"ndarray",Y);module.exports=G;
/** @license Apache-2.0 */
//# sourceMappingURL=index.js.map

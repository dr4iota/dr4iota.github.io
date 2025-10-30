const Y={re:0,im:0},R={re:1,im:0},oe={re:0,im:1};function p(e,t=0){return{re:e,im:t}}function E(e,t){return{re:e.re+t.re,im:e.im+t.im}}function T(e,t){return{re:e.re-t.re,im:e.im-t.im}}function Fe(e){return{re:-e.re,im:-e.im}}function y(e,t){return{re:e.re*t,im:e.im*t}}function _(e,t){return{re:e.re*t.re-e.im*t.im,im:e.re*t.im+e.im*t.re}}function b(e){return{re:e.re,im:-e.im}}function v(e){return e.re*e.re+e.im*e.im}function Pe(e){return Math.hypot(e.re,e.im)}function $(e){return Math.atan2(e.im,e.re)}function we(e){const t=v(e);return{re:e.re/t,im:-e.im/t}}function w(e,t){return _(e,we(t))}function k(e,t){return{re:e*Math.cos(t),im:e*Math.sin(t)}}function S(e,t){const n=Math.cos(t),r=Math.sin(t);return{re:e.re*n-e.im*r,im:e.re*r+e.im*n}}function Ne(e){return{re:Math.log(Pe(e)),im:$(e)}}function ae(e){const t=Math.sinh(e.re),n=Math.cosh(e.re),r=Math.sin(e.im),o=Math.cos(e.im);return w({re:t*o,im:n*r},{re:n*o,im:t*r})}function se(e){return y(Ne(w(E(R,e),T(R,e))),.5)}const z=2*Math.PI,H=(1+Math.sqrt(5))/2,$e=.5,J=Math.sqrt(3)/2,ie=Math.SQRT1_2,_e=1e-12,Rt={pmm:{name:"pmm",orbifold:"*2222",title:"Rectangular kaleidoscope",lattice:"rectangular",wedgeNormals:[{x:1,y:0},{x:0,y:1}],domain:[{x:0,y:0},{x:.5,y:0},{x:.5,y:.5*H},{x:0,y:.5*H}]},p4m:{name:"p4m",orbifold:"*442",title:"Square kaleidoscope",lattice:"square",wedgeNormals:[{x:0,y:1},{x:ie,y:-ie}],domain:[{x:0,y:0},{x:.5,y:0},{x:.5,y:.5}]},p6m:{name:"p6m",orbifold:"*632",title:"Hexagonal kaleidoscope",lattice:"triangular",wedgeNormals:[{x:0,y:1},{x:$e,y:-J}],domain:[{x:0,y:0},{x:.5,y:0},{x:.5,y:.5/Math.sqrt(3)}]}};function Z(e,t){return e==="square"?[{x:t,y:0},{x:0,y:t}]:e==="rectangular"?[{x:t,y:0},{x:0,y:t*H}]:[{x:t,y:0},{x:t/2,y:t*J}]}function Q(e,t=1){if(e==="triangular")return t/Math.sqrt(3);const[n,r]=Z(e,t);return Math.hypot(n.x+r.x,n.y+r.y)/2}function bt(e,t){const n=Q("triangular",t),r=Math.PI/3,o=Math.atan2(e.y,e.x),a=Math.floor((o%z+z)%z/r),i=r/2+a*r,s={x:e.x-n*Math.cos(i),y:e.y-n*Math.sin(i)};return a%2===0?s:{x:-s.x,y:-s.y}}function He(e,t,n){if(e==="square")return{x:t.x/n,y:t.y/n};if(e==="rectangular")return{x:t.x/n,y:t.y/(n*H)};const r=t.y/(n*J);return{x:t.x/n-r/2,y:r}}function qe(e,t,n){const[r,o]=Z(e,n),a=He(e,t,n),i=Math.round(a.x),s=Math.round(a.y),c=_e*n*n;let l={i,j:s,origin:{x:0,y:0}},u=Number.POSITIVE_INFINITY;for(let m=-1;m<=1;m+=1)for(let h=-1;h<=1;h+=1){const f=i+m,x=s+h,A={x:f*r.x+x*o.x,y:f*r.y+x*o.y},L=(t.x-A.x)**2+(t.y-A.y)**2;L<u-c&&(u=L,l={i:f,j:x,origin:A})}return l}function Lt(e){return e!=="triangular"}function St(e,t,n=1){const r=qe(e.lattice,t,n);let o=t.x-r.origin.x,a=t.y-r.origin.y;const i={x:o,y:a};let s=0;const c=-_e*n;for(let l=0;l<8;l+=1){let u=!1;for(const m of e.wedgeNormals){const h=o*m.x+a*m.y;h<c&&(o-=2*h*m.x,a-=2*h*m.y,s+=1,u=!0)}if(!u)break}return{point:{x:o,y:a},cellPoint:i,parity:s%2,reflections:s,cell:{i:r.i,j:r.j}}}function Ue(e,t=1){return e.domain.map(n=>({x:n.x*t,y:n.y*t}))}function P(e,t){return e.n.x*t.x+e.n.y*t.y-e.c}function Oe(e,t,n){const r=t.x-e.x,o=t.y-e.y,a=Math.hypot(r,o);let i={x:-o/a,y:r/a},s=i.x*e.x+i.y*e.y;return i.x*n.x+i.y*n.y-s<0&&(i={x:-i.x,y:-i.y},s=-s),{n:i,c:s}}function Ge(e,t){return e.x*t.x+e.y*t.y-e.t*t.t}function ze(e){const t=v(e),n=1/(1-t);return{x:2*e.re*n,y:2*e.im*n,t:(1+t)*n}}function N(e,t){return Math.asinh(Ge(ze(t),e))}function ce(e,t=!0){const n=t?1:-1;return{x:-n*Math.sin(e),y:n*Math.cos(e),t:0}}function je(e,t){const n=2*Math.atanh(t),r=Math.cosh(n);return{x:-Math.cos(e)*r,y:-Math.sin(e)*r,t:-Math.sinh(n)}}function le(e,t){if(e.shape===t)return e;if(e.shape==="square"){const n=Math.max(e.u,e.v),r=Math.min(e.u,e.v);return{shape:"simplex",b:[1-n,n-r,r]}}return{shape:"square",u:e.b[1]+e.b[2],v:e.b[2]}}function Me(e){const t=[Math.max(e[0],0),Math.max(e[1],0),Math.max(e[2],0)],n=t[0]+t[1]+t[2];return n>0?{shape:"simplex",b:[t[0]/n,t[1]/n,t[2]/n]}:{shape:"simplex",b:[1,0,0]}}const We={pmm:[2,2,2,2],p4m:[4,2,4],p6m:[6,2,3]};function Qe(e,t=1,n){const r=Ue(e,t),o=We[e.name];if(r.length===4){const h=r[1].x,f=r[2].y;return{shape:"square",orders:o,corners:r,walls:[],scales:[],toChart:x=>({shape:"square",u:x.x/h,v:x.y/f}),fromChart:x=>{const A=le(x,"square");return{x:A.u*h,y:A.v*f}}}}const a=r.map((h,f)=>({corner:h,order:o[f],i:f})).sort((h,f)=>f.order-h.order||h.i-f.i),i=n===void 0?a.findIndex(h=>h.i===0):a.findIndex(h=>h.order===n);if(i<0)throw new Error(`${e.name} has no corner of order ${n} to center a tile on`);const s=a.map(h=>h.corner),c=s.map((h,f)=>Oe(s[(f+1)%3],s[(f+2)%3],h)),l=c.map((h,f)=>P(h,s[f])),u=a.findIndex((h,f)=>f!==i&&h.order===2),m=[0,1,2].find(h=>h!==i&&h!==u)??0;return{shape:"simplex",orders:a.map(h=>h.order),tileCorner:i,vertexCorner:m,edgeCorner:u,corners:s,walls:c,scales:l,toChart:h=>Me([P(c[0],h)/l[0],P(c[1],h)/l[1],P(c[2],h)/l[2]]),fromChart:h=>{const f=le(h,"simplex");return{x:f.b[0]*s[0].x+f.b[1]*s[1].x+f.b[2]*s[2].x,y:f.b[0]*s[0].y+f.b[1]*s[1].y+f.b[2]*s[2].y}}}}function Ke(e){const t=Math.PI/e.p,r=[{corner:Y,order:e.p,wall:je(t,e.edgeDepth)},{corner:p(e.vertexDepth,0),order:e.q,wall:ce(t,!1)},{corner:k(e.edgeDepth,t),order:2,wall:ce(0,!0)}].map((s,c)=>({...s,i:c})).sort((s,c)=>c.order-s.order||s.i-c.i),o=r.findIndex(s=>s.i===0),a=r.map(s=>s.wall),i=r.map(s=>N(s.wall,s.corner));return{shape:"simplex",orders:r.map(s=>s.order),faceCorner:o,vertexCorner:r.findIndex(s=>s.i===1),edgeCorner:r.findIndex(s=>s.i===2),corners:r.map(s=>s.corner),walls:a,scales:i,toChart:s=>Me([N(a[0],s)/i[0],N(a[1],s)/i[1],N(a[2],s)/i[2]])}}function q(e){let t=1,n=Math.sqrt(Math.max(0,1-e*e));for(let r=0;r<60&&!(Math.abs(t-n)<=1e-17*t);r+=1){const o=(t+n)/2;n=Math.sqrt(t*n),t=o}return Math.PI/(2*t)}function K(e,t){const n=[1],r=[Math.sqrt(Math.max(0,1-t*t))],o=[t];let a=0;for(;Math.abs(o[a])>1e-16&&a<24;)n.push((n[a]+r[a])/2),r.push(Math.sqrt(n[a]*r[a])),o.push((n[a]-r[a])/2),a+=1;const i=new Array(a+1);i[a]=2**a*n[a]*e;for(let u=a;u>0;u-=1){const m=o[u]/n[u]*Math.sin(i[u]);i[u-1]=(Math.asin(Math.min(1,Math.max(-1,m)))+i[u])/2}const s=Math.sin(i[0]),c=Math.cos(i[0]),l=Math.sqrt(Math.max(0,1-t*t*s*s));return{sn:s,cn:c,dn:l}}function Te(e,t){const n=Math.sqrt(Math.max(0,1-t*t)),{sn:r,cn:o,dn:a}=K(e.re,t),{sn:i,cn:s,dn:c}=K(e.im,n),l=s*s+t*t*r*r*i*i;return{sn:p(r*c/l,o*a*i*s/l),cn:p(o*s/l,-r*a*i*c/l),dn:p(a*s*c/l,-t*t*r*o*i/l)}}function Ve(e,t){return Te(e,t).sn}const Xe=(Math.SQRT2-1)**2,Be=.4,Ye=2.6;function Je(e){let t=1e-12,n=1-1e-12;for(let r=0;r<200;r+=1){const o=(t+n)/2;if(q(Math.sqrt(Math.max(0,1-o*o)))/q(o)>e?t=o:n=o,n-t<1e-15)break}return(t+n)/2}function Ce(e){const t=Math.min(Ye,Math.max(Be,e)),n=t===1?Xe:Je(2/t),r=Math.sqrt(Math.max(0,1-n*n)),o=q(n),a=q(r),i=K(a/2,r);return{aspect:t,k:n,quarterK:o,quarterKp:a,centerScale:i.sn/i.cn}}const he=new Map;function ee(e){const t=Math.round(e*1e3)/1e3,n=he.get(t);if(n)return n;const r=Ce(t);return he.set(t,r),r}const te=Ce(1),Ze={a:R,b:Y};function et(e){return v(e.a)-v(e.b)}function It(e,t){return w(E(_(e.a,t),e.b),E(_(b(e.b),t),b(e.a)))}function V(e,t){return{a:E(_(e.a,t.a),_(e.b,b(t.b))),b:E(_(e.a,t.b),_(e.b,b(t.a)))}}function tt(e){return{a:b(e.a),b:Fe(e.b)}}function nt(e){const t=et(e);if(!(t>0))return Ze;const n=1/Math.sqrt(t);return{a:y(e.a,n),b:y(e.b,n)}}function j(e){return{a:k(1,e/2),b:Y}}function ue(e){const t=1/Math.sqrt(1-v(e));return{a:p(t),b:y(e,t)}}function rt(e,t){if(t<=0)return{kind:"diameter",angle:e+Math.PI/2};const n=t,r=1/t;return{kind:"circle",center:k((n+r)/2,e),radius:(r-n)/2}}function X(e,t){if(e.kind==="diameter")return S(b(t),2*e.angle);const n=T(t,e.center),r=e.radius*e.radius;return E(e.center,y(we(b(n)),r))}function Re(e,t){return e.kind==="diameter"?t.im*Math.cos(e.angle)-t.re*Math.sin(e.angle):Math.hypot(t.re-e.center.re,t.im-e.center.im)-e.radius}const Dt=["poincare","klein","halfplane","hband","vband","square","rect"],fe=Math.PI/2;function kt(e,t,n={}){switch(e){case"poincare":return t;case"klein":return y(t,2/(1+v(t)));case"halfplane":return B(w(E(R,t),T(R,t)));case"hband":return y(se(t),2);case"vband":return B(y(se(t),2));case"square":return me(t,te);case"rect":return me(t,ee(n.aspect??1))}}function Ft(e,t,n={}){switch(e){case"poincare":return t;case"klein":{const r=1-v(t),o=Math.sqrt(Math.max(r,0));return y(t,1/(1+o))}case"halfplane":return w(T(t,oe),E(t,oe));case"hband":return ae(y(t,.5));case"vband":return ae(y(B(t),-.5));case"square":return de(t,te);case"rect":return de(t,ee(n.aspect??1))}}function Pt(e,t,n={}){switch(e){case"poincare":case"klein":return v(t)<1;case"halfplane":return t.im>0;case"hband":return Math.abs(t.im)<fe;case"vband":return Math.abs(t.re)<fe;case"square":return Math.abs(t.re)<1&&Math.abs(t.im)<1;case"rect":{const r=ne(ee(n.aspect??1));return Math.abs(t.re)<r.re&&Math.abs(t.im)<r.im}}}function ne(e){return e.aspect>=1?p(e.aspect,1):p(1,1/e.aspect)}function B(e){return{re:-e.im,im:e.re}}function de(e,t){const{k:n,quarterK:r,quarterKp:o,centerScale:a}=t,i=ne(t),s=p(e.re/i.re*r,(e.im/i.im+1)/2*o),c=Ve(s,n),l=p(0,a);return w(T(c,l),E(c,l))}function me(e,t){const{k:n,quarterK:r,quarterKp:o,centerScale:a}=t,i=ne(t),s=_(p(0,a),w(E(R,e),T(R,e))),c=p(0,a);let l=p(0,o/2);const u=12;for(let m=1;m<=u;m+=1){const h=m/u,f=E(y(c,1-h),y(s,h));for(let x=0;x<24;x+=1){const{sn:A,cn:L,dn:G}=Te(l,n),I=T(A,f);if(v(I)<1e-30)break;const g=_(L,G);if(v(g)<1e-30)break;l=T(l,w(I,g))}}return p(l.re/r*i.re,(2*l.im/o-1)*i.im)}function ot(e,t){const n=(e-2)*(t-2);return n>4?"hyperbolic":n===4?"euclidean":"spherical"}function at(e,t){return ot(e,t)==="hyperbolic"}function pe(e){return Math.tanh(e/2)}function Nt(e,t){if(!Number.isInteger(e)||!Number.isInteger(t)||e<3||t<3)throw new Error(`{${e},${t}} is not a regular tiling: p and q must be whole numbers ≥ 3`);if(!at(e,t))throw new Error(`{${e},${t}} is not a hyperbolic tiling: (p-2)(q-2) must exceed 4`);const n=Math.PI/e,r=Math.PI/t,o=Math.acosh(Math.cos(n)*Math.cos(r)/(Math.sin(n)*Math.sin(r))),a=Math.acosh(Math.cos(r)/Math.sin(n)),i=Math.acosh(Math.cos(n)/Math.sin(r)),s=pe(a);return{p:e,q:t,circumradius:o,inradius:a,halfEdge:i,vertexDepth:pe(o),edgeDepth:s,edgeMirror:rt(n,s),wedgeMirror:{kind:"diameter",angle:n}}}function $t(e){const t=2*Math.PI/e.p,n=2*Math.PI/e.q,r=[];for(let o=0;o<e.p;o+=1){const a=o*t,i=ue(k(e.edgeDepth,a+Math.PI/e.p));r.push(W(i,j(Math.PI)));const s=ue(k(e.vertexDepth,a));r.push(W(s,j(n))),r.push(W(s,j(-n)))}return r}function W(e,t){return V(e,V(t,tt(e)))}function Ht(e,t,n=64){let r=e,o=v(r.a);for(let a=0;a<n;a+=1){let i=!1;for(const s of t){const c=V(r,s),l=v(c.a);l<o*(1-1e-12)&&(r=c,o=l,i=!0)}if(!i)break}return nt(r)}const O=64,xe=1e-12;function qt(e){return e.q%2===0}function Ut(e,t,n=O){const r=Math.PI/e.p;let o=t,a=0,i=0,s=t;const c=()=>{s=o;const u=2*r,m=Math.floor($(o)/u);m!==0&&(o=S(o,-m*u)),$(o)>r+xe&&(o=X(e.wedgeMirror,o),a+=1)};c();let l=!1;for(let u=0;u<n;u+=1){if(Re(e.edgeMirror,o)>=-xe){l=!0;break}o=X(e.edgeMirror,o),a+=1,i+=1,c()}return{point:o,facePoint:s,parity:a%2,reflections:a,faceSteps:i,converged:l}}function Ot(e){return e.shape==="square"?{x:e.u,y:e.v}:{x:e.b[1],y:e.b[2]}}function Gt(e){if(!Number.isInteger(e)||e<=0)throw new Error(`motif raster size must be a positive integer, got ${e}`);return{size:e,data:new Uint8ClampedArray(e*e*4)}}function st(e,t,n,r,o,a){const i=o-n,s=a-r,c=i*i+s*s;let l=0;c>0&&(l=Math.min(1,Math.max(0,((e-n)*i+(t-r)*s)/c)));const u=e-(n+l*i),m=t-(r+l*s);return u*u+m*m}function it(e,t,n){if(e.length===1)return Math.hypot(t-e[0].x,n-e[0].y);let r=Number.POSITIVE_INFINITY;for(let o=0;o+1<e.length;o+=1){const a=st(t,n,e[o].x,e[o].y,e[o+1].x,e[o+1].y);a<r&&(r=a)}return Math.sqrt(r)}function ct(e,t,n,r,o,a){const i=e[t+3]/255,s=a+i*(1-a);if(s<=0){e[t]=0,e[t+1]=0,e[t+2]=0,e[t+3]=0;return}const c=i*(1-a)/s,l=a/s;e[t]=e[t]*c+n*255*l,e[t+1]=e[t+1]*c+r*255*l,e[t+2]=e[t+2]*c+o*255*l,e[t+3]=s*255}function lt(e,t){const{size:n,data:r}=e;for(let o=n-t.x1;o<n-t.x0;o+=1)if(!(o<0||o>=n))for(let a=n-t.y1;a<n-t.y0;a+=1){if(a<0||a>=n)continue;const i=n-1-o,s=n-1-a;if(i<0||i>=n||s<0||s>=n)continue;const c=(o*n+a)*4,l=(s*n+i)*4;r[c]=r[l],r[c+1]=r[l+1],r[c+2]=r[l+2],r[c+3]=r[l+3]}}function zt(e,t,n="simplex"){if(t.points.length===0||t.opacity<=0)return null;const{size:r,data:o}=e,a=.5/r,i=t.width+a;let s=Number.POSITIVE_INFINITY,c=Number.POSITIVE_INFINITY,l=Number.NEGATIVE_INFINITY,u=Number.NEGATIVE_INFINITY;for(const g of t.points)s=Math.min(s,g.x),c=Math.min(c,g.y),l=Math.max(l,g.x),u=Math.max(u,g.y);const m=Math.max(0,Math.floor((s-i)*r)),h=Math.max(0,Math.floor((c-i)*r)),f=Math.min(r,Math.ceil((l+i)*r)+1),x=Math.min(r,Math.ceil((u+i)*r)+1);if(m>=f||h>=x)return null;const[A,L,G]=t.color;for(let g=h;g<x;g+=1){const Se=(g+.5)/r;for(let F=m;F<f;F+=1){const Ie=(F+.5)/r,De=it(t.points,Ie,Se),re=(i-De)/(2*a);if(re<=0)continue;const ke=Math.min(1,re)*t.opacity;ct(o,(g*r+F)*4,A,L,G,ke)}}const I={x0:m,y0:h,x1:f,y1:x};return n==="simplex"&&lt(e,I),I}function ht(e,t,n){const{to:r,mirrored:o}=n;if(r.length!==e)return!1;for(let a=0;a<e;a+=1)if(!Number.isInteger(r[a])||r[a]<0||r[a]>=e||r[r[a]]!==a)return!1;for(let a=0;a<e;a+=1){let i=!0,s=a;for(let c=0;c<t;c+=1){const l=i?(s+e-1)%e:s,u=r[l];o?(s=s===l?u:(u+1)%e,i=!i):s=s===l?(u+1)%e:u}if(!i||s!==a)return!1}return!0}function*ut(e){const t=new Array(e).fill(-1);function*n(r){let o=r;for(;o<e&&t[o]>=0;)o+=1;if(o===e){yield[...t];return}t[o]=o,yield*n(o+1);for(let a=o+1;a<e;a+=1)t[a]>=0||(t[o]=a,t[a]=o,yield*n(o+1),t[a]=-1);t[o]=-1}yield*n(0)}function ft(e,t){let n="";for(let r=0;r<e;r+=1)for(const o of[!1,!0]){const a=c=>o?((r-1-c)%e+e)%e:(c+r)%e,i=new Array(e);for(let c=0;c<e;c+=1)i[a(c)]=a(t[c]);const s=i.join(",");(n===""||s<n)&&(n=s)}return n}const ye=new Map;function jt(e,t,n){const r=`${e},${t},${n}`,o=ye.get(r);if(o)return o;const a=new Map;for(const c of ut(e)){if(!ht(e,t,{to:c,mirrored:n}))continue;const u=ft(e,c);a.has(u)||a.set(u,{to:u.split(",").map(Number),mirrored:n})}const i=Array.from({length:e},(c,l)=>l).join(","),s=[...a.entries()].sort(([c],[l])=>c===i?-1:l===i?1:c<l?-1:1).map(([,c])=>c);return ye.set(r,s),s}const dt=1,mt=4;function D(e){const t=10**mt;return Math.round(e*t)/t}const pt=new Set(["version","base","domain","sides","strokes","unknown"]);function Wt(e,t,n={}){const{domain:r,sides:o,unknown:a}=n,i=t.map(c=>({points:c.points.map(l=>({x:D(l.x),y:D(l.y)})),width:D(c.width),color:c.color.map(D),opacity:D(c.opacity)})),s={version:dt,base:e,...r==="tile"?{domain:r,...o?{sides:o}:{}}:{},strokes:i};return a&&Object.keys(a).length>0?{...s,unknown:a}:s}function C(e){return typeof e=="number"&&Number.isFinite(e)}function xt(e){if(typeof e!="object"||e===null)return null;const{x:t,y:n}=e;return C(t)&&C(n)?{x:t,y:n}:null}function yt(e){if(typeof e!="object"||e===null)return null;const{points:t,width:n,color:r,opacity:o}=e;if(!Array.isArray(t)||t.length===0||!C(n)||n<=0||!C(o)||!Array.isArray(r)||r.length!==3||!r.every(C))return null;const a=[];for(const i of t){const s=xt(i);if(!s)return null;a.push(s)}return{points:a,width:n,opacity:o,color:[r[0],r[1],r[2]]}}function Qt(e){if(typeof e!="object"||e===null)return null;const t=e;if(!C(t.version)||t.version<1||typeof t.base!="string"||!Array.isArray(t.strokes))return null;const n=t.strokes.map(yt).filter(s=>s!==null),r={};for(const[s,c]of Object.entries(t))pt.has(s)||(r[s]=c);typeof t.unknown=="object"&&t.unknown!==null&&Object.assign(r,t.unknown);const o=t.domain==="tile"?"tile":"triangle",a=C(t.sides)&&t.sides>=3?Math.round(t.sides):void 0,i={version:t.version,base:t.base,...o==="tile"?{domain:o,...a?{sides:a}:{}}:{},strokes:n};return Object.keys(r).length>0?{...i,unknown:r}:i}function gt(e){const{unknown:t,...n}=e;return{...t,...n}}function Kt(e){return new TextEncoder().encode(JSON.stringify(gt(e))).length}const Vt=e=>({to:Array.from({length:e},(t,n)=>n),mirrored:!0});function vt(e){const t=e.edgeDepth,n=1/t;return{kind:"circle",center:p((t+n)/2,0),radius:(n-t)/2}}function Et(e,t){const n=w(p(t.re-e,t.im),p(1-e*t.re,-e*t.im)),r=p(-n.re,-n.im);return w(p(r.re+e,r.im),p(1+e*r.re,e*r.im))}function At(e,t,n,r=O){const{p:o}=e,a=2*Math.PI/o,i=vt(e);let s=S(n,-Math.PI/o),c=0,l=!1;for(let u=0;u<=r;u+=1){const m=(Math.round($(s)/a)%o+o)%o,h=S(s,-m*a);if(Re(i,h)>=-1e-9){l=!0;break}if(u===r)break;const f=t.mirrored?X(i,h):Et(e.edgeDepth,h);s=S(f,t.to[m]*a),c+=1}return{point:s,crossings:c,mirrored:t.mirrored&&c%2===1,converged:l}}function wt(e){const t=e.vertexDepth;return 2*t/(1+t*t)}const Xt={turns:0,flip:!1};function _t(e,t,n){return S(t.flip?p(n.re,-n.im):n,t.turns*2*Math.PI/e.p)}function ge(e,t,n,r){const o=At(e,t,_t(e,n,r));return{point:o.point,mirrored:o.mirrored!==n.flip}}function Bt(e,t,n,r){const o=t.mirrored?n:{...n,flip:!1},a=[p(.043,.017),p(-.021,.052)],i=a.map(s=>ge(e,t,o,r(s)));for(const s of t.mirrored?[o.flip,!o.flip]:[!1])for(let c=0;c<e.p;c+=1){const l={turns:c,flip:s};if(a.every((m,h)=>{const f=ge(e,t,l,m);return f.mirrored===i[h].mirrored&&Math.hypot(f.point.re-i[h].point.re,f.point.im-i[h].point.im)<1e-6}))return l}return o}function d(e){if(!Number.isFinite(e))throw new Error(`cannot emit non-finite GLSL float: ${e}`);const t=e.toPrecision(9);return/[.e]/.test(t)?t:`${t}.0`}function M(e,t){return`vec2(${d(e)}, ${d(t)})`}function U(e,t,n){return`vec3(${d(e)}, ${d(t)}, ${d(n)})`}const be=`
  h = max(h, 0.0);
  float sum = h.x + h.y + h.z;
  if (!(sum > 0.0)) return vec3(1.0, 0.0, 0.0);
  return h / sum;`,Yt=`
vec2 cMul(vec2 u, vec2 v) {
  return vec2(u.x * v.x - u.y * v.y, u.x * v.y + u.y * v.x);
}

vec2 cConj(vec2 u) { return vec2(u.x, -u.y); }

vec2 cInv(vec2 u) { return cConj(u) / dot(u, u); }

vec2 cDiv(vec2 u, vec2 v) { return cMul(u, cInv(v)); }

vec2 cRotate(vec2 u, float theta) {
  float c = cos(theta);
  float s = sin(theta);
  return vec2(u.x * c - u.y * s, u.x * s + u.y * c);
}

// Spelled out from exp() rather than the built-in sinh/cosh: those arrived
// with GLSL ES 3.00, and this library must compile in the ES 1.00 dialect
// three.js emits by default.
float hSinh(float x) { return 0.5 * (exp(x) - exp(-x)); }
float hCosh(float x) { return 0.5 * (exp(x) + exp(-x)); }

vec2 cTanh(vec2 u) {
  float sr = hSinh(u.x);
  float cr = hCosh(u.x);
  float si = sin(u.y);
  float ci = cos(u.y);
  return cDiv(vec2(sr * ci, cr * si), vec2(cr * ci, sr * si));
}

/** Reflection across the line through the origin at \`angle\`. */
vec2 reflectLine(vec2 z, float angle) {
  return cRotate(cConj(z), 2.0 * angle);
}
`;function Jt(e){switch(e){case"poincare":return`
bool inProjection(vec2 p) { return dot(p, p) < 1.0; }
vec2 toDisk(vec2 p) { return p; }
`;case"klein":return`
bool inProjection(vec2 p) { return dot(p, p) < 1.0; }
// Radial: tanh(d) ↦ tanh(d/2).
vec2 toDisk(vec2 p) { return p / (1.0 + sqrt(max(1.0 - dot(p, p), 0.0))); }
`;case"halfplane":return`
bool inProjection(vec2 p) { return p.y > 0.0; }
// Inverse Cayley.
vec2 toDisk(vec2 p) { return cDiv(p - vec2(0.0, 1.0), p + vec2(0.0, 1.0)); }
`;case"hband":return`
const float BAND_HALF_EXTENT = ${d(Math.PI/2)};
bool inProjection(vec2 p) { return abs(p.y) < BAND_HALF_EXTENT; }
vec2 toDisk(vec2 p) { return cTanh(0.5 * p); }
`;case"vband":return`
const float BAND_HALF_EXTENT = ${d(Math.PI/2)};
bool inProjection(vec2 p) { return abs(p.x) < BAND_HALF_EXTENT; }
vec2 toDisk(vec2 p) { return cTanh(0.5 * vec2(p.y, -p.x)); }
`;case"square":return ve(te,Mt);case"rect":return ve(null,Tt)}}const Mt=6,Tt=8;function ve(e,t){const n=t-1;return`${e?`
const float SQ_QUARTER_K = ${d(e.quarterK)};
const float SQ_QUARTER_KP = ${d(e.quarterKp)};
const float SQ_MODULUS = ${d(e.k)};
const float SQ_MODULUS_COMPLEMENT = ${d(Math.sqrt(1-e.k*e.k))};
const float SQ_CENTER_SCALE = ${d(e.centerScale)};
const vec2 SQ_HALF_EXTENT = ${M(1,1)};
`:`
uniform float SQ_QUARTER_K;
uniform float SQ_QUARTER_KP;
uniform float SQ_MODULUS;
uniform float SQ_MODULUS_COMPLEMENT;
uniform float SQ_CENTER_SCALE;
uniform vec2 SQ_HALF_EXTENT;
`}
const float SQ_ASCENT_GAIN = ${d(2**n)};

bool inProjection(vec2 p) {
  return abs(p.x) < SQ_HALF_EXTENT.x && abs(p.y) < SQ_HALF_EXTENT.y;
}

/** Real Jacobi sn, cn, dn, packed as a vec3. */
vec3 jacobiReal(float u, float k) {
  float a[${t}];
  float c[${t}];
  a[0] = 1.0;
  c[0] = k;
  float b = sqrt(max(0.0, 1.0 - k * k));
  for (int i = 1; i < ${t}; ++i) {
    float previous = a[i - 1];
    a[i] = 0.5 * (previous + b);
    c[i] = 0.5 * (previous - b);
    b = sqrt(previous * b);
  }

  // At the top of the ladder the modulus has vanished and the amplitude is
  // linear; the descent walks it back down.
  float phi = SQ_ASCENT_GAIN * a[${n}] * u;
  for (int i = ${n}; i > 0; --i) {
    phi = 0.5 * (asin(clamp((c[i] / a[i]) * sin(phi), -1.0, 1.0)) + phi);
  }

  float sn = sin(phi);
  return vec3(sn, cos(phi), sqrt(max(0.0, 1.0 - k * k * sn * sn)));
}

/** Complex sn, from the real functions at k and k' (A&S 16.21). */
vec2 jacobiSn(vec2 w) {
  vec3 x = jacobiReal(w.x, SQ_MODULUS);
  vec3 y = jacobiReal(w.y, SQ_MODULUS_COMPLEMENT);
  float denominator = y.y * y.y
    + SQ_MODULUS * SQ_MODULUS * x.x * x.x * y.x * y.x;
  return vec2(x.x * y.z, x.y * x.z * y.x * y.y) / denominator;
}

vec2 toDisk(vec2 p) {
  // Stretch the window onto sn's rectangle [−K, K] × [0, K′]; the modulus already
  // matched those proportions to the window's aspect.
  vec2 w = vec2(
    (p.x / SQ_HALF_EXTENT.x) * SQ_QUARTER_K,
    ((p.y / SQ_HALF_EXTENT.y + 1.0) * 0.5) * SQ_QUARTER_KP);
  vec2 zeta = jacobiSn(w);
  // The dilation by the center's own sn value is a half-plane isometry, and it
  // is what puts the tiling's center at the window's center.
  vec2 center = vec2(0.0, SQ_CENTER_SCALE);
  return cDiv(zeta - center, zeta + center);
}
`}const Zt=`
vec2 diskApply(vec2 a, vec2 b, vec2 z) {
  return cDiv(cMul(a, z) + b, cMul(cConj(b), z) + cConj(a));
}
`;function en(e){const[t,n]=Z(e.lattice,1),r=t.x*n.y-t.y*n.x,o={c0:{x:n.y/r,y:-t.y/r},c1:{x:-n.x/r,y:t.x/r}},[a,i]=e.wedgeNormals;return`
const vec2 LATTICE_A1 = ${M(t.x,t.y)};
const vec2 LATTICE_A2 = ${M(n.x,n.y)};
const mat2 LATTICE_INV = mat2(
  ${d(o.c0.x)}, ${d(o.c0.y)},
  ${d(o.c1.x)}, ${d(o.c1.y)});
const vec2 WEDGE_N1 = ${M(a.x,a.y)};
const vec2 WEDGE_N2 = ${M(i.x,i.y)};
// Walls count as inside. Larger than the CPU's slack because float32
// rounding is coarser; both exist so a point sitting on a mirror settles
// instead of ping-ponging across it.
const float FOLD_EPS = 1.0e-5;

// Translate to the Voronoi cell of the nearest lattice point, then fold by
// the stabilizer's mirrors. The nine-way search is what makes the
// triangular lattice exact — rounding the fractional coordinates alone
// picks the wrong cell near the hexagon's corners.
/**
 * Two-colouring of the cells, or −1 where none exists.
 *
 * The same criterion as the hyperbolic case read through the lattice: (i + j)
 * alternates across every edge of a square or rectangular cell, while a hexagonal
 * cell's two diagonal neighbours leave it unchanged — which is the same fact as
 * {6,3} having an odd vertex degree.
 */
const float CELL_COLORS = ${e.lattice==="triangular"?"-1.0":"2.0"};

vec2 foldDomain(vec2 p, out float parity, out float cellColor, out vec2 facePoint) {
  vec2 frac = LATTICE_INV * (p / cellSize);
  vec2 base = floor(frac + 0.5);
  vec2 cellIndex = base;
  float tie = FOLD_EPS * cellSize * cellSize;
  float bestDist = 1.0e20;
  vec2 origin = vec2(0.0);
  for (int di = -1; di <= 1; ++di) {
    for (int dj = -1; dj <= 1; ++dj) {
      vec2 idx = base + vec2(float(di), float(dj));
      vec2 candidate = cellSize * (idx.x * LATTICE_A1 + idx.y * LATTICE_A2);
      float dist = dot(p - candidate, p - candidate);
      if (dist < bestDist - tie) {
        bestDist = dist;
        origin = candidate;
        cellIndex = idx;
      }
    }
  }

  vec2 z = p - origin;
  // The cell point, before the mirrors reduce it to one fundamental triangle.
  facePoint = z / cellSize;
  float wall = -FOLD_EPS * cellSize;
  float reflections = 0.0;
  for (int pass = 0; pass < 8; ++pass) {
    bool folded = false;
    float s1 = dot(z, WEDGE_N1);
    if (s1 < wall) {
      z -= 2.0 * s1 * WEDGE_N1;
      reflections += 1.0;
      folded = true;
    }
    float s2 = dot(z, WEDGE_N2);
    if (s2 < wall) {
      z -= 2.0 * s2 * WEDGE_N2;
      reflections += 1.0;
      folded = true;
    }
    if (!folded) break;
  }

  parity = mod(reflections, 2.0);
  // Double mod: GLSL's mod follows the sign of its second argument on some drivers and
  // of its first on others, and cellIndex goes negative.
  cellColor = CELL_COLORS < 0.0
    ? -1.0
    : mod(mod(cellIndex.x + cellIndex.y, 2.0) + 2.0, 2.0);
  return z;
}
`}function tn(e,t){const n=Qe(e,1,t),r=t!==void 0&&t!==(e.lattice==="triangular"?6:4);if(n.shape==="square")return`
#define CHART_SQUARE 1

// The domain is a quarter of the cell, anchored at the lattice point, so dividing by its
// half-extents lands it on the unit square. \`z\` is unused, and a motif must not read it.
const vec2 CHART_HALF = ${M(n.corners[1].x,n.corners[2].y)};

vec3 chartCoord(vec2 q) {
  return vec3(q / CHART_HALF, 0.0);
}

/**
 * Distance to the tile's **own edge**, as against the mirrors that cut across it.
 *
 * Which weight that is depends on the tiling, not on the chart's ordering: corners
 * are ranked by descending symmetry order, so the face centre leads for {7,3} but
 * the *vertex* leads for its dual {3,7}. Reaching for the primary weight would
 * outline a mirror on half the tilings, so the index is baked in from the CPU chart,
 * which knows the roles.
 */
// The domain is a *quarter* of the cell, anchored at the lattice point — so u = 0 and
// v = 0 are the mirrors through the cell's centre and only u = 1 and v = 1 are the
// cell's own edges. Taking the minimum of all four, as this once did, outlined the
// interior mirrors too and drew a grid twice as fine as the tiling.
float tileEdge(vec3 chart) {
  return min(1.0 - chart.x, 1.0 - chart.y);
}

/**
 * The chart's weights by what each corner is to the tile: its center, its vertex, its
 * edge's midpoint (each 1 at its corner, 0 on the wall opposite, the three summing to 1).
 * The chart's own order is by symmetry, which names a different corner first on a tiling
 * and on its dual.
 */
vec3 chartRoles(vec3 chart) {
  // A quarter of the cell: the lattice point is the center, the far corner the vertex, and
  // what lies between them toward a side the edge's midpoint.
  float hi = max(chart.x, chart.y);
  float lo = min(chart.x, chart.y);
  return vec3(1.0 - hi, lo, hi - lo);
}

/** How fast each of those weights changes per unit length, in the same order: exact and
 * constant, as \`wallGradient\` is, for a line drawn along a level of them. */
vec3 chartRoleGradients() {
  float g = 1.0 / min(CHART_HALF.x, CHART_HALF.y);
  return vec3(g, g, 2.0 * g);
}

/**
 * How fast a chart weight changes per unit length, for the weight nearest a wall.
 *
 * This replaces \`fwidth\` for line drawing, and the reason is a real bug rather than
 * tidiness. Every chart weight is a *distance to a mirror*, so the fold turns it into a
 * V at each mirror — and \`fwidth\` is a finite difference across a 2x2 pixel quad, which
 * **cancels** when the V's apex falls mid-quad. Measured on \`p6m\`: as the quad grid
 * slides across a mirror, \`fwidth\` runs 1.5e-2 → 0 → 1.5e-2, so the line goes fat, then
 * vanishes, then fat again. Panning slides the grid, so every line in the app breathed
 * and dropped out — and since all lines sit exactly on folds, none of them escaped it.
 *
 * The weights are \`distance / scale\` with a unit-normal wall, so the gradient is simply
 * \`1 / scale\` — exact, constant, and immune to where the pixel grid happens to land. The
 * caller multiplies by the length a pixel spans, which it takes from a quantity that is
 * smooth in screen space.
 */
float wallGradient(vec3 chart) {
  float u = min(chart.x, 1.0 - chart.x) * CHART_HALF.x;
  float v = min(chart.y, 1.0 - chart.y) * CHART_HALF.y;
  return u <= v ? 1.0 / CHART_HALF.x : 1.0 / CHART_HALF.y;
}

float tileGradient() {
  return 1.0 / min(CHART_HALF.x, CHART_HALF.y);
}

/**
 * Tile coordinates as texture coordinates, for a drawing made on the whole tile
 * rather than on one fundamental triangle.
 *
 * The tile is centred on the origin of \`facePoint\`, so halving by its circumradius and
 * offsetting lands it in the unit square. Points outside the polygon are not in the
 * tile at all, so clipping needs no test — and there are no internal seams, which is
 * what keeps a stroke crossing an inner mirror continuous.
 */
const float FACE_RADIUS = ${d(Q(e.lattice,1))};

vec2 faceUv(vec2 facePoint) {
  return facePoint / (2.0 * FACE_RADIUS) + 0.5;
}
${Ae}
${Ee(e,t)}
`;const o=n.walls.map(i=>U(i.n.x,i.n.y,i.c)),a=n.scales;return`
#define CHART_SIMPLEX 1

// Each wall packs as (normal.xy, offset); the divisor is the corner-to-wall
// distance, so hᵢ = 1 at corner i and 0 along wall i.
const vec3 CHART_WALL0 = ${o[0]};
const vec3 CHART_WALL1 = ${o[1]};
const vec3 CHART_WALL2 = ${o[2]};
const vec3 CHART_SCALE = ${U(a[0],a[1],a[2])};

vec3 chartCoord(vec2 q) {
  vec3 h = vec3(
    dot(CHART_WALL0.xy, q) - CHART_WALL0.z,
    dot(CHART_WALL1.xy, q) - CHART_WALL1.z,
    dot(CHART_WALL2.xy, q) - CHART_WALL2.z) / CHART_SCALE;${be}
}

/**
 * Distance to the tile's **own edge**, as against the mirrors that cut across it.
 *
 * Which weight that is depends on the tiling, not on the chart's ordering: corners
 * are ranked by descending symmetry order, so the face centre leads for {7,3} but
 * the *vertex* leads for its dual {3,7}. Reaching for the primary weight would
 * outline a mirror on half the tilings, so the index is baked in from the CPU chart,
 * which knows the roles.
 */
float tileEdge(vec3 chart) {
  return chart[${n.tileCorner??0}];
}

/**
 * The chart's weights by what each corner is to the tile: its center, its vertex, its
 * edge's midpoint (each 1 at its corner, 0 on the wall opposite, the three summing to 1).
 * The chart's own order is by symmetry, which names a different corner first on a tiling
 * and on its dual.
 */
vec3 chartRoles(vec3 chart) {
  return vec3(chart[${n.tileCorner??0}], chart[${n.vertexCorner??1}],
    chart[${n.edgeCorner??2}]);
}

/** How fast each of those weights changes per unit length, in the same order: exact and
 * constant, as \`wallGradient\` is, for a line drawn along a level of them. */
vec3 chartRoleGradients() {
  return 1.0 / vec3(CHART_SCALE[${n.tileCorner??0}],
    CHART_SCALE[${n.vertexCorner??1}], CHART_SCALE[${n.edgeCorner??2}]);
}

/**
 * How fast a chart weight changes per unit length, for the weight nearest a wall.
 *
 * This replaces \`fwidth\` for line drawing, and the reason is a real bug rather than
 * tidiness. Every chart weight is a *distance to a mirror*, so the fold turns it into a
 * V at each mirror — and \`fwidth\` is a finite difference across a 2x2 pixel quad, which
 * **cancels** when the V's apex falls mid-quad. Measured on \`p6m\`: as the quad grid
 * slides across a mirror, \`fwidth\` runs 1.5e-2 → 0 → 1.5e-2, so the line goes fat, then
 * vanishes, then fat again. Panning slides the grid, so every line in the app breathed
 * and dropped out — and since all lines sit exactly on folds, none of them escaped it.
 *
 * The weights are \`distance / scale\` with a unit-normal wall, so the gradient is simply
 * \`1 / scale\` — exact, constant, and immune to where the pixel grid happens to land. The
 * caller multiplies by the length a pixel spans, which it takes from a quantity that is
 * smooth in screen space.
 */
float wallGradient(vec3 chart) {
  if (chart.x <= chart.y && chart.x <= chart.z) return 1.0 / CHART_SCALE.x;
  return chart.y <= chart.z ? 1.0 / CHART_SCALE.y : 1.0 / CHART_SCALE.z;
}

float tileGradient() {
  return 1.0 / CHART_SCALE[${n.tileCorner??0}];
}

/**
 * Tile coordinates as texture coordinates, for a drawing made on the whole tile
 * rather than on one fundamental triangle.
 *
 * The tile is centred on the origin of \`facePoint\`, so halving by its circumradius and
 * offsetting lands it in the unit square. Points outside the polygon are not in the
 * tile at all, so clipping needs no test — and there are no internal seams, which is
 * what keeps a stroke crossing an inner mirror continuous.
 */
const float FACE_RADIUS = ${d(Q(e.lattice,1))};
${r?Ct:`
vec2 faceUv(vec2 facePoint) {
  return facePoint / (2.0 * FACE_RADIUS) + 0.5;
}
${Ae}`}
${Ee(e,t)}
`}function Ee(e,t){const n=e.lattice==="triangular"?6:4,r=t??n,o=e.lattice==="rectangular"?2:r,a=r===3?Math.PI/6:0;return`
const float FRAME_SIDES = ${d(o)};
const float FRAME_ANGLE = ${d(a)};

/** The tile's frame point and one pixel's length there (\`pixel\` in cell units). The rule
 * is unused: flat tiles are translates of one another. */
vec2 tileFrame(vec2 facePoint, float pixel, vec4 ruleA, vec4 ruleB, float ruleMirrored,
    out float frameStep, out float mirrored) {
  mirrored = 0.0;
  frameStep = pixel / FACE_RADIUS;
  return (faceUv(facePoint) - 0.5) * 2.0;
}
${Le}`}const Le=`
vec2 frameSector(vec2 w, float mirrors) {
  float r = length(w);
  if (r < 1.0e-9) return w;
  float turn = 6.2831853 / FRAME_SIDES;
  float a = atan(w.y, w.x) - FRAME_ANGLE;
  a = mod(mod(a + 0.5 * turn, turn) + turn, turn) - 0.5 * turn;
  if (mirrors > 0.5) a = abs(a);
  return r * vec2(cos(a), sin(a));
}
`;function nn(e,t=O){const n=e.edgeDepth,r=1/n,o=(r-n)/2;return`
const float FRAME_SIDES = ${d(e.p)};
const float FRAME_HALF = ${d(Math.PI/e.p)};
// The frame is the tiling's own way up, a corner on the x axis and an edge's midpoint a
// half sector on, so the middle tile's texture is upright on an unturned screen.
const float FRAME_ANGLE = FRAME_HALF;
const float FRAME_TURN = ${d(2*Math.PI/e.p)};
const float FRAME_EDGE_DEPTH = ${d(n)};
const vec2 FRAME_EDGE_CENTER = ${M((n+r)/2,0)};
const float FRAME_EDGE_RADIUS = ${d(o)};
const float FRAME_EDGE_RADIUS2 = ${d(o*o)};
const float FRAME_KLEIN = ${d(wt(e))};

float frameRuleTo(float k, vec4 ruleA, vec4 ruleB) {
  if (k < 0.5) return ruleA.x;
  if (k < 1.5) return ruleA.y;
  if (k < 2.5) return ruleA.z;
  if (k < 3.5) return ruleA.w;
  if (k < 4.5) return ruleB.x;
  if (k < 5.5) return ruleB.y;
  if (k < 6.5) return ruleB.z;
  return ruleB.w;
}

/** The half-turn about the midpoint of the edge on the x axis. */
vec2 frameHalfTurn(vec2 z) {
  float m = FRAME_EDGE_DEPTH;
  vec2 o = -cDiv(vec2(z.x - m, z.y), vec2(1.0 - m * z.x, -m * z.y));
  return cDiv(vec2(o.x + m, o.y), vec2(1.0 + m * o.x, m * o.y));
}

// How the tile at the origin is taken (tile-frame.ts, FrameStart): an angle, a multiple of
// the tile's turn, after a flip about the x axis (y above 0.5). The camera carries it as its
// pose is reduced, so no tile's picture jumps as the view travels.
uniform vec2 frameStart;

vec2 tileFrame(vec2 z, float pixel, vec4 ruleA, vec4 ruleB, float ruleMirrored,
    out float frameStep, out float mirrored) {
  if (frameStart.y > 0.5) z.y = -z.y;
  z = cRotate(z, frameStart.x);
  z = cRotate(z, -FRAME_HALF);
  float crossings = 0.0;
  for (int step = 0; step < ${t}; ++step) {
    // The angle, defined at the very middle too (atan(0, 0) is not).
    float k = floor(atan(z.y, dot(z, z) > 0.0 ? z.x : 1.0) / FRAME_TURN + 0.5);
    k = mod(mod(k, FRAME_SIDES) + FRAME_SIDES, FRAME_SIDES);
    vec2 t = cRotate(z, -k * FRAME_TURN);
    vec2 offset = t - FRAME_EDGE_CENTER;
    if (length(offset) >= FRAME_EDGE_RADIUS - FOLD_EPS) break;
    t = ruleMirrored > 0.5
      ? FRAME_EDGE_CENTER + FRAME_EDGE_RADIUS2 * offset / dot(offset, offset)
      : frameHalfTurn(t);
    z = cRotate(t, frameRuleTo(k, ruleA, ruleB) * FRAME_TURN);
    crossings += 1.0;
  }
  mirrored = abs((ruleMirrored > 0.5 ? mod(crossings, 2.0) : 0.0) - step(0.5, frameStart.y));
  // Klein's model, scaled to put the corners at radius 1; its lengths are at most
  // sqrt(1 − r²) of the hyperbolic ones, r the Klein radius.
  vec2 klein = 2.0 * z / (1.0 + dot(z, z));
  frameStep = pixel * sqrt(max(1.0 - dot(klein, klein), 0.0)) / FRAME_KLEIN;
  return cRotate(klein, FRAME_HALF) / FRAME_KLEIN;
}
${Le}`}const Ae=`
float tileColor(vec2 facePoint, float cellColor) {
  return cellColor;
}`,Ct=`
const float FACE_TURN = ${d(Math.PI/3)};
const float FACE_TWO_PI = ${d(2*Math.PI)};

vec2 faceUv(vec2 facePoint) {
  float k = floor(mod(atan(facePoint.y, facePoint.x), FACE_TWO_PI) / FACE_TURN);
  float at = FACE_TURN * 0.5 + k * FACE_TURN;
  vec2 local = facePoint - FACE_RADIUS * vec2(cos(at), sin(at));
  if (mod(k, 2.0) >= 1.0) local = -local;
  return local / (2.0 * FACE_RADIUS) + 0.5;
}

/**
 * The triangles of {3,6} are two-colored though its cells are not: those pointing one way
 * and those pointing the other, which is whether the corner they sit on is an odd one. A
 * triangle is seen from each of its three vertices in a sector of one parity, so the three
 * agree.
 */
float tileColor(vec2 facePoint, float cellColor) {
  return mod(floor(mod(atan(facePoint.y, facePoint.x), FACE_TWO_PI) / FACE_TURN), 2.0);
}`;function rn(e){const t=Ke(e),n=t.walls.map(o=>U(o.x,o.y,o.t)),r=t.scales;return`
#define CHART_SIMPLEX 1

const vec3 CHART_WALL0 = ${n[0]};
const vec3 CHART_WALL1 = ${n[1]};
const vec3 CHART_WALL2 = ${n[2]};
const vec3 CHART_SCALE = ${U(r[0],r[1],r[2])};

/** Lift a disk point to the ⟨x,x⟩ = −1 sheet. */
vec3 hyperboloid(vec2 z) {
  float rho = dot(z, z);
  float s = 1.0 / (1.0 - rho);
  return vec3(2.0 * z * s, (1.0 + rho) * s);
}

float minkowskiDot(vec3 a, vec3 b) {
  return a.x * b.x + a.y * b.y - a.z * b.z;
}

float hAsinh(float x) { return log(x + sqrt(x * x + 1.0)); }

vec3 chartCoord(vec2 z) {
  vec3 x = hyperboloid(z);
  vec3 h = vec3(
    hAsinh(minkowskiDot(x, CHART_WALL0)),
    hAsinh(minkowskiDot(x, CHART_WALL1)),
    hAsinh(minkowskiDot(x, CHART_WALL2))) / CHART_SCALE;${be}
}

/**
 * Distance to the tile's **own edge**, as against the mirrors that cut across it.
 *
 * Which weight that is depends on the tiling, not on the chart's ordering: corners
 * are ranked by descending symmetry order, so the face centre leads for {7,3} but
 * the *vertex* leads for its dual {3,7}. Reaching for the primary weight would
 * outline a mirror on half the tilings, so the index is baked in from the CPU chart,
 * which knows the roles.
 */
float tileEdge(vec3 chart) {
  return chart[${t.faceCorner}];
}

/**
 * The chart's weights by what each corner is to the tile: its center, its vertex, its
 * edge's midpoint (each 1 at its corner, 0 on the wall opposite, the three summing to 1).
 * The chart's own order is by symmetry, which names a different corner first on a tiling
 * and on its dual.
 */
vec3 chartRoles(vec3 chart) {
  return vec3(chart[${t.faceCorner}], chart[${t.vertexCorner}],
    chart[${t.edgeCorner}]);
}

/** How fast each of those weights changes per unit length, in the same order: exact and
 * constant, as \`wallGradient\` is, for a line drawn along a level of them. */
vec3 chartRoleGradients() {
  return 1.0 / vec3(CHART_SCALE[${t.faceCorner}], CHART_SCALE[${t.vertexCorner}],
    CHART_SCALE[${t.edgeCorner}]);
}

/**
 * How fast a chart weight changes per unit length, for the weight nearest a wall.
 *
 * This replaces \`fwidth\` for line drawing, and the reason is a real bug rather than
 * tidiness. Every chart weight is a *distance to a mirror*, so the fold turns it into a
 * V at each mirror — and \`fwidth\` is a finite difference across a 2x2 pixel quad, which
 * **cancels** when the V's apex falls mid-quad. Measured on \`p6m\`: as the quad grid
 * slides across a mirror, \`fwidth\` runs 1.5e-2 → 0 → 1.5e-2, so the line goes fat, then
 * vanishes, then fat again. Panning slides the grid, so every line in the app breathed
 * and dropped out — and since all lines sit exactly on folds, none of them escaped it.
 *
 * The weights are \`distance / scale\` with a unit-normal wall, so the gradient is simply
 * \`1 / scale\` — exact, constant, and immune to where the pixel grid happens to land. The
 * caller multiplies by the length a pixel spans, which it takes from a quantity that is
 * smooth in screen space.
 */
float wallGradient(vec3 chart) {
  if (chart.x <= chart.y && chart.x <= chart.z) return 1.0 / CHART_SCALE.x;
  return chart.y <= chart.z ? 1.0 / CHART_SCALE.y : 1.0 / CHART_SCALE.z;
}

float tileGradient() {
  return 1.0 / CHART_SCALE[${t.faceCorner}];
}

/**
 * Tile coordinates as texture coordinates, for a drawing made on the whole tile
 * rather than on one fundamental triangle.
 *
 * The tile is centred on the origin of \`facePoint\`, so halving by its circumradius and
 * offsetting lands it in the unit square. Points outside the polygon are not in the
 * tile at all, so clipping needs no test — and there are no internal seams, which is
 * what keeps a stroke crossing an inner mirror continuous.
 */
const float FACE_RADIUS = ${d(e.vertexDepth)};

vec2 faceUv(vec2 facePoint) {
  return facePoint / (2.0 * FACE_RADIUS) + 0.5;
}
`}function on(e,t=O){const n=e.edgeMirror;if(n.kind!=="circle")throw new Error("a hyperbolic edge mirror is always a circle");const r=Math.PI/e.p;return`
const float FOLD_WEDGE = ${d(r)};
const float FOLD_TURN = ${d(2*r)};
const vec2 EDGE_CENTER = ${M(n.center.re,n.center.im)};
const float EDGE_RADIUS = ${d(n.radius)};
const float EDGE_RADIUS2 = ${d(n.radius*n.radius)};
// See the wallpaper fold: walls count as inside, with float32-sized slack.
const float FOLD_EPS = 1.0e-5;

/** Reduce into the wedge 0 ≤ arg z ≤ π/p about the face center. */
vec2 foldWedge(vec2 z, inout float reflections) {
  float k = floor(atan(z.y, z.x) / FOLD_TURN);
  if (k != 0.0) z = cRotate(z, -k * FOLD_TURN);
  if (atan(z.y, z.x) > FOLD_WEDGE + FOLD_EPS) {
    z = reflectLine(z, FOLD_WEDGE);
    reflections += 1.0;
  }
  return z;
}

/**
 * Two-colouring of the faces, or −1 where none exists.
 *
 * Baked per tiling: the faces around a vertex form a q-cycle, so the face graph is
 * bipartite exactly when q is even. For odd q a parity accumulated along the fold
 * would depend on the path and flicker as the viewer moved, which is worse than
 * absent — hence a value callers can test rather than a lie.
 */
const float CELL_COLORS = ${e.q%2===0?"2.0":"-1.0"};

vec2 foldDomain(vec2 z, out float parity, out float cellColor, out vec2 facePoint) {
  float reflections = 0.0;
  // Counted apart from the mirrors: a wedge fold moves within one face, an inversion
  // in the edge moves to the next, and only the second labels a face.
  float faceSteps = 0.0;
  // Recorded before every wedge reduction, so it ends up holding the point as it stood
  // in the face — the transforms after the last inversion are exactly the within-face
  // ones.
  facePoint = z;
  z = foldWedge(z, reflections);
  for (int step = 0; step < ${t}; ++step) {
    vec2 offset = z - EDGE_CENTER;
    if (length(offset) >= EDGE_RADIUS - FOLD_EPS) break;
    z = EDGE_CENTER + EDGE_RADIUS2 * offset / dot(offset, offset);
    reflections += 1.0;
    faceSteps += 1.0;
    facePoint = z;
    z = foldWedge(z, reflections);
  }
  parity = mod(reflections, 2.0);
  // −1 means no such colouring exists for this tiling, and a style must handle it
  // rather than pretend.
  cellColor = CELL_COLORS < 0.0 ? -1.0 : mod(faceSteps, 2.0);
  return z;
}
`}export{qt as A,fe as B,Y as C,Ze as D,$t as E,Xt as F,Ke as G,jt as H,Vt as I,Yt as J,en as K,tn as L,Zt as M,Jt as N,on as O,Dt as P,rn as Q,nn as R,H as S,Gt as T,zt as U,Qt as V,Rt as W,Kt as X,gt as Y,Wt as Z,tt as a,v as b,ot as c,It as d,p as e,kt as f,ue as g,Pe as h,Pt as i,$ as j,nt as k,S as l,V as m,j as n,ee as o,St as p,Q as q,Nt as r,bt as s,Ft as t,Ot as u,Lt as v,Qe as w,Ut as x,Bt as y,Ht as z};

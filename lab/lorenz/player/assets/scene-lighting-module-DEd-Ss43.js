import{W as e,mt as t,r as n,t as r}from"./array-instance-transforms-C5C7nfIr.js";import{M as i,N as a,c as o,l as s,s as c}from"./index-Dg5rZ0wr.js";function l(e){return Math.max(e,0)**2.2}var u=3e3,d=1e6,f=2048,p=1024;(f/256)**2;var m=7180,h=m+2304,g=2304/2,_=h+8+g*4,v=.15,y={point:0,spot:1,directional:2,sky:3,ambient:4,portal:5,rect:5},b=Math.PI/180,x=28,S=27,C=32,w=92,T=1.5,E=10,D=.75,O=5e3,k=2,A=140,j=1,M=1.15,N=.85,P=new Float32Array(16),F=t.create(),I=t.create(),L=[0,0,0],R=[0,0,0],z=[0,0,0],B=[0,0,0],V={type:`perspective`,fov:1,near:1,far:1e3},H={type:`orthographic`,size:1,near:1,far:1e3},U=[0,0,0],W=[0,0,0],G=class{constructor(){this.data=new Float32Array(_),this.dataBits=new Uint32Array(this.data.buffer),this.shadowCameras=new Float32Array(256*128),this.shadowTiles=new Float32Array(256*4),this.shadowViewReach=new Float64Array(256*4),this.lightingOrigin=[0,0,0],this.shadowViewCasters=new Uint8Array(256),this.viewCasterPresence=new Float32Array(256),this.previousData=new Float32Array(_),this.previousShadowCameras=new Float32Array(256*128),this.shadowCount=0,this.shadowPages=0,this.revision=0,this.bakedRevision=0,this.skyOcclusionDistance=100,this.bakedSunDirection=new Float32Array(3),this.sunBaked=!1,this.shaderFeatures=0,this.bakedData=new Float32Array(2304),this.previousBakedData=new Float32Array(2304),this.bakedFloats=0,this.previousBakedFloats=-1,this.packed=!1,this.requestCount=0,this.requestLights=Array(128).fill(null),this.requestTransforms=Array(128).fill(null),this.requestOffsets=new Int32Array(128),this.requestViews=new Int32Array(128),this.requestWanted=new Int32Array(128),this.requestGranted=new Int32Array(128),this.requestImportance=new Float64Array(128),this.requestOnScreen=new Uint8Array(128),this.requestFirstView=new Int32Array(128),this.requestDynamicOnly=new Uint8Array(128),this.previousWanted=new WeakMap,this.previousDynamicWanted=new WeakMap,this.sunOffset=-1,this.sunShadowDistance=0,this.lamps=[],this.lampCount=0,this.copyMatrix=new Float32Array(16),this.lampPosition=[0,0,0],this.arrayedLamps=new WeakMap,this.lampRows=new WeakMap}writeLightGrid(e){let t=this.data,n=this.dataBits,r=[0,0],i=1/0,a=-1/0,o=1/0,s=-1/0,c=e=>(t[e+3]===y.point||t[e+3]===y.spot)&&t[e+7]>0;for(let n=0;n<e;n+=1){let e=m+n*36;if(!c(e)){r[n>>5]|=1<<(n&31);continue}let l=t[e],u=t[e+2],d=t[e+7];i=Math.min(i,l-d),a=Math.max(a,l+d),o=Math.min(o,u-d),s=Math.max(s,u+d)}let l=h,u=l+8,d=i<=a,f=d?Math.max(1,Math.max(a-i,s-o)/48):1,p=d?Math.min(48,Math.ceil((a-i)/f)):0,g=d?Math.min(48,Math.ceil((s-o)/f)):0;t[l]=d?i:0,t[l+1]=d?o:0,t[l+2]=f,t[l+3]=p,n[l+4]=r[0]>>>0,n[l+5]=r[1]>>>0,n[l+6]=g,n[l+7]=0,n.fill(0,u,u+p*g*2);for(let r=0;r<e;r+=1){let e=m+r*36;if(!c(e))continue;let a=t[e],s=t[e+2],l=t[e+7],d=Math.max(0,Math.floor((a-l-i)/f)),h=Math.min(p-1,Math.floor((a+l-i)/f)),_=Math.max(0,Math.floor((s-l-o)/f)),v=Math.min(g-1,Math.floor((s+l-o)/f)),y=u+(r>>5),b=1<<(r&31);for(let e=_;e<=v;e+=1)for(let t=d;t<=h;t+=1){let r=Math.max(i+t*f,Math.min(a,i+(t+1)*f)),c=Math.max(o+e*f,Math.min(s,o+(e+1)*f));(r-a)**2+(c-s)**2>l*l||(n[y+(e*p+t)*2]|=b)}}}gatherLamp(e,t,n){let r=t[12],i=t[13],a=t[14],o=this.lampPosition;if(o[0]=r,o[1]=i,o[2]=a,Q(n,o,e.range))return;let s=this.lamps[this.lampCount];s||(this.lamps[this.lampCount]=s={state:e,matrix:new Float32Array(16),position:[0,0,0],distance:0}),s.state=e,s.matrix.set(t),s.position[0]=r,s.position[1]=i,s.position[2]=a,s.distance=Math.hypot(r-n.position[0],i-n.position[1],a-n.position[2])-e.range,this.lampCount+=1}rowOf(e,t){let n=t.getState(),r=this.lampRows.get(e);if(r&&r.state===n)return r;let i=[0,0,0],a=[];for(let r of this.copiesOf(t)){let t=[e[0]*r[12]+e[4]*r[13]+e[8]*r[14]+e[12]*r[15],e[1]*r[12]+e[5]*r[13]+e[9]*r[14]+e[13]*r[15],e[2]*r[12]+e[6]*r[13]+e[10]*r[14]+e[14]*r[15]];a.push(t),i[0]+=t[0]/n.count,i[1]+=t[1]/n.count,i[2]+=t[2]/n.count}let o=0;for(let e of a)o=Math.max(o,Math.sqrt((e[0]-i[0])**2+(e[1]-i[1])**2+(e[2]-i[2])**2));let s={state:n,center:i,radius:o+1};return this.lampRows.set(e,s),s}copiesOf(e){let t=e.getState(),n=this.arrayedLamps.get(t);return n||this.arrayedLamps.set(t,n=r(t).map(e=>Float32Array.from(e))),n}collect(r,i,o=!1){let s=i??null;this.updateLightingOrigin(s);let c=this.packEnvironment(r,s);this.requestCount=0,this.bakedFloats=0,this.lampCount=0;let l=0;for(let i of r.getObjectsByCapability(`light`)){if(!i.isEnabled())continue;let r=i.getComponent(a.TYPE),o=i.getComponent(e.TYPE);if(!(r instanceof a)||!(o instanceof e))continue;let u=r.getState();if(!u.enabled)continue;if(s&&!u.castShadows&&u.mobility!==`static`&&u.kind!==`portal`){let e=i.getComponent(n.TYPE),r=e instanceof n?e:null,a=r?.getState()??null;if(r&&a&&a.mode===`linear`&&a.count>1){let e=o.getMatrix(),n=this.copyMatrix,i=this.lampPosition,a=this.rowOf(e,r);if(Q(s,a.center,u.range+a.radius))continue;for(let a of this.copiesOf(r))i[0]=e[0]*a[12]+e[4]*a[13]+e[8]*a[14]+e[12]*a[15],i[1]=e[1]*a[12]+e[5]*a[13]+e[9]*a[14]+e[13]*a[15],i[2]=e[2]*a[12]+e[6]*a[13]+e[10]*a[14]+e[14]*a[15],!Q(s,i,u.range)&&this.gatherLamp(u,t.multiply(n,e,a),s)}else{let e=o.getWorldOrigin(),t=o.getMatrix(),n=this.copyMatrix;n.set(t),n[12]=e[0],n[13]=e[1],n[14]=e[2],this.gatherLamp(u,n,s)}continue}if(c>=64)continue;let d=m+c*36;this.packLight(d,u,o.getMatrix(),o.getWorldOrigin())&&(this.write(d+x,-1),this.write(d+x+1,0),this.write(d+S,-1),u.castShadows&&(this.addRequest(r,o,d,s,!1),u.mobility===`static`&&this.addRequest(r,o,d,s,!0)),u.mobility===`static`&&this.rememberBaked(d),(u.kind===`portal`||u.kind===`rect`)&&(l|=1),u.mobility===`static`&&(l|=2),c++)}let u=this.lamps;this.lampCount>64-c&&Z(u,this.lampCount);for(let e=0;e<this.lampCount&&c<64;e+=1){let t=u[e],n=m+c*36;this.packLight(n,t.state,t.matrix,t.position)&&(this.write(n+x,-1),this.write(n+x+1,0),this.write(n+S,-1),(t.state.kind===`portal`||t.state.kind===`rect`)&&(l|=1),c++)}for(let e=0;e<this.lampCount;e+=1)u[e].state=null;this.shaderFeatures=l,this.write(0,c),this.write(1,c>0?1:0);let d=this.allocateShadows(s);o&&this.reportShadows(),this.releaseRequests(),(this.bakedFloats!==this.previousBakedFloats||!K(this.bakedData,this.previousBakedData,this.bakedFloats))&&(this.bakedRevision++,this.previousBakedData.set(this.bakedData.subarray(0,this.bakedFloats)),this.previousBakedFloats=this.bakedFloats);let f=d*128,p=!this.packed||d!==this.shadowCount||!K(this.data,this.previousData,h)||!K(this.shadowCameras,this.previousShadowCameras,f);return this.shadowCount=d,p&&(this.revision++,this.previousData.set(this.data.subarray(0,h)),this.writeLightGrid(c),this.previousShadowCameras.set(this.shadowCameras.subarray(0,f)),this.packed=!0),this.revision}getRevision(){return this.revision}updateLightingOrigin(e){let t=this.lightingOrigin;if(e){let n=d*.75;if(Math.abs(e.position[0]-t[0])>n||Math.abs(e.position[1]-t[1])>n||Math.abs(e.position[2]-t[2])>n)for(let n=0;n<3;n+=1)t[n]=Math.round(e.position[n]/d)*d}for(let e=0;e<3;e+=1){let n=Math.fround(t[e]);this.write(4+e,n),this.write(8+e,t[e]-n)}}getBakedRevision(){return this.bakedRevision}getSkyOcclusionDistance(){return this.skyOcclusionDistance}getBakedSunDirection(){return this.sunBaked?this.bakedSunDirection:null}getShaderFeatures(){return this.shaderFeatures}getCount(){return this.data[0]}getShadowCount(){return this.shadowCount}getShadowPageCount(){return this.shadowPages}packEnvironment(e,t){this.sunOffset=-1,this.sunBaked=!1,this.skyOcclusionDistance=100;for(let n of e.getObjectsByCapability(`environment-light`)){if(!n.isEnabled())continue;let e=n.getComponent(i.TYPE);if(!(e instanceof i))continue;let r=e.getState();this.skyOcclusionDistance=r.skyOcclusionDistance;let a=0;if(r.skyEnabled){let e=m+a*36;this.clearLight(e,y.sky),this.write(e+8,l(r.skyColor[0])*r.skyIntensity),this.write(e+9,l(r.skyColor[1])*r.skyIntensity),this.write(e+10,l(r.skyColor[2])*r.skyIntensity),this.write(e+24,l(r.groundColor[0])*r.skyIntensity),this.write(e+25,l(r.groundColor[1])*r.skyIntensity),this.write(e+26,l(r.groundColor[2])*r.skyIntensity),a++}if(r.ambientEnabled){let e=m+a*36;this.clearLight(e,y.ambient),this.write(e+8,l(r.ambientColor[0])*r.ambientIntensity),this.write(e+9,l(r.ambientColor[1])*r.ambientIntensity),this.write(e+10,l(r.ambientColor[2])*r.ambientIntensity),a++}if(r.sunEnabled){let e=m+a*36;this.clearLight(e,y.directional),te(r.sunAzimuth,r.sunElevation,B),this.write(e+4,B[0]),this.write(e+5,B[1]),this.write(e+6,B[2]);let n=Math.min(Math.max(1+r.sunElevation,0),1),i=r.sunIntensity*n;this.write(e+8,l(r.sunColor[0])*i),this.write(e+9,l(r.sunColor[1])*i),this.write(e+10,l(r.sunColor[2])*i),r.sunShadows&&(this.bakedSunDirection.set(B),this.sunBaked=!0),r.sunShadows&&t&&(this.sunOffset=e,this.sunShadowDistance=r.sunShadowDistance),a++}return a}return 0}addRequest(e,t,n,r,i){let a=this.requestCount++,o=e.getState(),s=o.kind===`point`?6:1,c=t.getWorldOrigin(),l=r?ee(r,c[0],c[1],c[2],o.range):X,u=l*(s===1?k:j),d=o.mobility===`static`&&!i||o.mobility===`stationary`,f=i?this.previousDynamicWanted:this.previousWanted,m=f.get(e)??256;for(;m<1024&&u>m*M;)m*=2;for(;m>256&&u<m*.5*N;)m/=2;f.get(e)!==m&&f.set(e,m),this.requestDynamicOnly[a]=i?1:0,this.requestLights[a]=e,this.requestTransforms[a]=t,this.requestOffsets[a]=n,this.requestViews[a]=s,this.requestWanted[a]=d?p:m,this.requestImportance[a]=l,this.requestOnScreen[a]=d||!r||$(r,c[0],c[1],c[2],o.range)?1:0,d&&(this.requestImportance[a]=X*2)}allocateShadows(e){let t=this.sunOffset>=0?3*q(p):0;for(let e=0;e<this.requestCount;e+=1){let n=this.requestOnScreen[e]?this.requestWanted[e]:0;this.requestGranted[e]=n,t+=this.requestViews[e]*q(n)}for(;t>256;){let e=-1,n=-1;for(let t=0;t<this.requestCount;t+=1){let r=this.requestGranted[t];r!==0&&(r>256&&(e<0||this.requestImportance[t]<this.requestImportance[e]||this.requestImportance[t]===this.requestImportance[e]&&r>this.requestGranted[e])&&(e=t),(n<0||this.requestImportance[t]<this.requestImportance[n])&&(n=t))}let r=e>=0?e:n;if(r<0)break;let i=this.requestGranted[r],a=e>=0?i/2:0;t-=this.requestViews[r]*(q(i)-q(a)),this.requestGranted[r]=a}let n=0;this.sunOffset>=0&&(n=3);for(let e=0;e<this.requestCount;e+=1)this.requestFirstView[e]=this.requestGranted[e]>0?n:-1,this.requestGranted[e]>0&&(n+=this.requestViews[e]);let r=0;for(let e=p;e>=256;e/=2){if(e===1024&&this.sunOffset>=0)for(let t=0;t<3;t+=1)r=this.placeTile(t,e,r);for(let t=0;t<this.requestCount;t+=1)if(this.requestGranted[t]===e)for(let n=0;n<this.requestViews[t];n+=1)r=this.placeTile(this.requestFirstView[t]+n,e,r)}this.shadowPages=Math.ceil(r/64),this.sunOffset>=0&&e&&this.packSunShadow(this.sunOffset,0,this.sunShadowDistance,e);for(let e=0;e<this.requestCount;e+=1){if(this.requestGranted[e]===0)continue;let t=this.requestTransforms[e],n=this.requestLights[e],r=t.getMatrix(),i=t.getWorldOrigin(),a=n.getState(),o=this.requestDynamicOnly[e]===1;for(let t=0;t<this.requestViews[e];t+=1)this.shadowViewCasters[this.requestFirstView[e]+t]=o?1:0;a.kind===`point`?this.packPointShadow(this.requestOffsets[e],this.requestFirstView[e],a,i,o):a.kind===`portal`?this.packPortalShadow(this.requestOffsets[e],this.requestFirstView[e],a,r,i,o):this.packSpotShadow(this.requestOffsets[e],this.requestFirstView[e],a,r,i,o)}return n}writeShadowSlot(e,t,n,r){if(r){this.write(e+S,t);return}this.write(e+x,t),this.write(e+x+1,n)}setDynamicCasterPresence(e,t){let n=t?1:0;return this.viewCasterPresence[e]===n?!1:(this.viewCasterPresence[e]=n,this.write(12+e*28+23,n),!0)}placeTile(e,t,n){let r=n%64,i=e*4;return this.shadowTiles[i]=Math.floor(n/64),this.shadowTiles[i+1]=J(r)*256,this.shadowTiles[i+2]=J(r>>1)*256,this.shadowTiles[i+3]=t,n+q(t)}reportShadows(){for(let e=0;e<this.requestCount;e+=1)this.requestDynamicOnly[e]!==1&&this.requestLights[e].setShadowGrant(this.requestGranted[e],this.requestWanted[e],this.requestOnScreen[e]===1)}rememberBaked(e){for(let t=0;t<36;t+=1)this.bakedData[this.bakedFloats+t]=t===x?0:this.data[e+t]+(t<3?this.lightingOrigin[t]:0);this.bakedFloats+=36}releaseRequests(){for(let e=0;e<this.requestCount;e+=1)this.requestLights[e]=null,this.requestTransforms[e]=null}clearLight(e,t){for(let t=0;t<36;t++)this.write(e+t,0);this.write(e+3,t),this.write(e+x,-1)}packLight(e,t,n,r){let i=n[0],a=n[1],o=n[2],s=n[4],c=n[5],u=n[6],d=n[8],f=n[9],p=n[10],m=Math.hypot(i,a,o),h=Math.hypot(s,c,u),g=Math.hypot(d,f,p);if(h<1e-9||m<1e-9||g<1e-9)return!1;let _=t.intensity,v=this.lightingOrigin;this.write(e,r[0]-v[0]),this.write(e+1,r[1]-v[1]),this.write(e+2,r[2]-v[2]),this.write(e+3,y[t.kind]),this.write(e+4,-s/h),this.write(e+5,-c/h),this.write(e+6,-u/h),this.write(e+7,t.range),this.write(e+8,l(t.color[0])*_),this.write(e+9,l(t.color[1])*_),this.write(e+10,l(t.color[2])*_),this.write(e+11,t.mobility===`static`?1:0),this.write(e+12,Math.cos(t.innerAngle*b)),this.write(e+13,Math.cos(t.outerAngle*b)),this.write(e+14,t.width/2),this.write(e+15,t.height/2),this.write(e+16,i/m),this.write(e+17,a/m),this.write(e+18,o/m),this.write(e+19,t.specialLit?1:0),this.write(e+20,d/g),this.write(e+21,f/g),this.write(e+22,p/g),this.write(e+23,0);for(let t=24;t<36;t++)this.write(e+t,0);return!0}readLightFrame(e,t){this.toLightingSpace(t,L);let n=Math.hypot(e[4],e[5],e[6]),r=Math.hypot(e[8],e[9],e[10])||1;B[0]=-e[4]/n,B[1]=-e[5]/n,B[2]=-e[6]/n,z[0]=e[8]/r,z[1]=e[9]/r,z[2]=e[10]/r}packSpotShadow(e,n,r,i,a,o=!1){this.writeShadowSlot(e,n,1,o);let c=Math.min(170,r.outerAngle*2+4)*b,l=r.range,u=Math.max(1,Math.min(10,l*.001));V.fov=c,V.near=u,V.far=l,s(P,V,1,null,u,l),this.readLightFrame(i,a),R[0]=L[0]+B[0],R[1]=L[1]+B[1],R[2]=L[2]+B[2],t.lookAt(F,L,R,z),this.writeView(n,T*2*Math.tan(c/2)/this.tileSize(n),0,u,l),this.writeReach(n,L,l)}packPortalShadow(e,n,r,i,a,o=!1){this.writeShadowSlot(e,n,1,o);let c=A*b,l=r.range,u=Math.max(1,Math.min(10,l*.001));V.fov=c,V.near=u,V.far=l,s(P,V,1,null,u,l),this.readLightFrame(i,a),R[0]=L[0]+B[0],R[1]=L[1]+B[1],R[2]=L[2]+B[2],t.lookAt(F,L,R,z),this.writeView(n,T*2*Math.tan(c/2)/this.tileSize(n),0,u,l,(r.width+r.height)/2,Math.tan(c/2)),this.writeReach(n,L,l)}packPointShadow(e,n,r,i,a=!1){this.writeShadowSlot(e,n,6,a);let o=w*b,c=r.range,l=Math.max(1,Math.min(10,c*.001));V.fov=o,V.near=l,V.far=c,s(P,V,1,null,l,c);let u=T*2*Math.tan(o/2)/this.tileSize(n);for(let e=0;e<6;e++){this.toLightingSpace(i,L);let r=e>>1,a=e&1?-1:1;R[0]=L[0]+(r===0?a:0),R[1]=L[1]+(r===1?a:0),R[2]=L[2]+(r===2?a:0),z[0]=0,z[1]=r===1?0:1,z[2]=r===1?1:0,t.lookAt(F,L,R,z),this.writeView(n+e,u,0,l,c),this.writeReach(n+e,L,c)}}packSunShadow(e,n,r,i){this.write(e+x,n),this.write(e+x+1,3),B[0]=this.data[e+4],B[1]=this.data[e+5],B[2]=this.data[e+6];let a=B[0],o=B[1],c=B[2],l=Math.max(E*2,r),u=E,d=0;for(let r=0;r<3;r++){let f=(r+1)/3,p=r===2?l:D*E*(l/E)**+f+(1-D)*(E+(l-E)*f);this.write(e+C+r,p);let m=ne(i,u-(u-d)*v,p,U),h=m*2/this.tileSize(n+r),g=Math.abs(o)>.99,_=g?0:1,y=g?1:0,b=o*y-c*_,x=c*0-a*y,S=a*_-o*0,w=Math.hypot(b,x,S)||1;b/=w,x/=w,S/=w;let k=x*c-S*o,A=S*a-b*c,j=b*o-x*a,M=Math.round((U[0]*b+U[1]*x+U[2]*S)/h)*h,N=Math.round((U[0]*k+U[1]*A+U[2]*j)/h)*h,I=U[0]*a+U[1]*o+U[2]*c,B=m+O,V=b*M+k*N+a*I,W=x*M+A*N+o*I,G=S*M+j*N+c*I,K=this.lightingOrigin;R[0]=V-K[0],R[1]=W-K[1],R[2]=G-K[2],L[0]=R[0]-a*B,L[1]=R[1]-o*B,L[2]=R[2]-c*B,z[0]=k,z[1]=A,z[2]=j,t.lookAt(F,L,R,z),H.size=m,H.near=1,H.far=B+m,s(P,H,1,null,1,B+m),this.writeView(n+r,0,T*h,1,B+m),this.writeReach(n+r,L,-1),d=u,u=p}this.write(e+C+3,0)}writeReach(e,t,n){let r=e*4,i=this.lightingOrigin;this.shadowViewReach[r]=t[0]+i[0],this.shadowViewReach[r+1]=t[1]+i[1],this.shadowViewReach[r+2]=t[2]+i[2],this.shadowViewReach[r+3]=n}toLightingSpace(e,t){let n=this.lightingOrigin;return t[0]=e[0]-n[0],t[1]=e[1]-n[1],t[2]=e[2]-n[2],t}tileSize(e){return this.shadowTiles[e*4+3]}writeView(e,n,r,i,a,o=0,s=0){t.multiply(I,P,F);let c=e*4,l=this.shadowTiles[c+3],u=12+e*28;for(let e=0;e<16;e++)this.write(u+e,I[e]);this.write(u+16,this.shadowTiles[c]),this.write(u+17,1/f),this.write(u+18,n),this.write(u+19,r),this.write(u+20,this.shadowTiles[c+1]/f),this.write(u+21,this.shadowTiles[c+2]/f),this.write(u+22,l/f),this.write(u+23,this.viewCasterPresence[e]),this.write(u+24,i),this.write(u+25,a),this.write(u+26,o),this.write(u+27,s);let d=e*128;for(let e=0;e<16;e++)this.writeShadowCamera(d+e,I[e]);let p=this.lightingOrigin;W[0]=p[0]-(F[0]*F[12]+F[1]*F[13]+F[2]*F[14])+0,W[1]=p[1]-(F[4]*F[12]+F[5]*F[13]+F[6]*F[14])+0,W[2]=p[2]-(F[8]*F[12]+F[9]*F[13]+F[10]*F[14])+0;for(let e=0;e<3;e+=1){let t=Math.fround(W[e]);this.writeShadowCamera(d+48+e,t),this.writeShadowCamera(d+Y[e],W[e]-t+0)}this.writeShadowCamera(d+52,l),this.writeShadowCamera(d+53,l),this.writeShadowCamera(d+64,-F[2]),this.writeShadowCamera(d+65,-F[6]),this.writeShadowCamera(d+66,-F[10]),F[12]=0,F[13]=0,F[14]=0,t.multiply(I,P,F);for(let e=0;e<16;e++)this.writeShadowCamera(d+76+e,I[e]);this.writeShadowCamera(d+92,i),this.writeShadowCamera(d+93,a),this.writeShadowCamera(d+94,0)}write(e,t){this.data[e]=t}writeShadowCamera(e,t){this.shadowCameras[e]=t}};function K(e,t,n){for(let r=0;r<n;r+=1)if(e[r]!==t[r])return!1;return!0}function q(e){return e>0?(e/256)**2:0}function J(e){let t=e&1431655765;return t=(t|t>>1)&858993459,t=(t|t>>2)&252645135,t=(t|t>>4)&16711935,(t|t>>8)&65535}var Y=[51,75,95],X=1e9;function ee(e,t,n,r,i){let a=e.viewportHeight/2/(e.perspective?Math.tan(e.fovY/2):e.halfHeight);if(!e.perspective)return i*a;let o=Math.hypot(t-e.position[0],n-e.position[1],r-e.position[2]);return o<=i?X-o:i/o*a}function Z(e,t){for(let n=1;n<t;n+=1){let t=e[n],r=n-1;for(;r>=0&&e[r].distance>t.distance;)e[r+1]=e[r],--r;e[r+1]=t}}function Q(e,t,n){let r=t[0]-e.position[0],i=t[1]-e.position[1],a=t[2]-e.position[2],o=u+n;return o<0||r*r+i*i+a*a>o*o?!0:!$(e,t[0],t[1],t[2],n)}function $(e,t,n,r,i){let a=t-e.position[0],o=n-e.position[1],s=r-e.position[2],c=a*e.forward[0]+o*e.forward[1]+s*e.forward[2],l=Math.abs(a*e.right[0]+o*e.right[1]+s*e.right[2]),u=Math.abs(a*e.up[0]+o*e.up[1]+s*e.up[2]);if(!e.perspective)return l<=e.halfHeight*e.aspect+i&&u<=e.halfHeight+i;if(c<-i)return!1;let d=Math.tan(e.fovY/2),f=d*e.aspect;return l-f*c<=i*Math.hypot(1,f)&&u-d*c<=i*Math.hypot(1,d)}function te(e,t,n){let r=e*b,i=t*b;return n[0]=-Math.cos(i)*Math.sin(r),n[1]=-Math.sin(i),n[2]=-Math.cos(i)*Math.cos(r),n}function ne(e,t,n,r){let i=e.perspective?Math.tan(e.fovY/2)*t:e.halfHeight,a=e.perspective?Math.tan(e.fovY/2)*n:e.halfHeight,o=Math.hypot(i,i*e.aspect),s=Math.hypot(a,a*e.aspect),c=Math.min(n,Math.max(t,(n*n+s*s-t*t-o*o)/(2*(n-t)))),l=Math.hypot(n-c,s);return r[0]=e.position[0]+e.forward[0]*c,r[1]=e.position[1]+e.forward[1]*c,r[2]=e.position[2]+e.forward[2]*c,Math.ceil(Math.max(l,Math.hypot(c-t,o)))}var re={wgsl:`${o}
struct SceneLight {
	// xyz: position in cm; w: kind (0 point, 1 spot, 2 directional, 3 sky, 4 ambient, 5 portal)
	positionKind: vec4<f32>,
	// xyz: unit direction the light shines in; w: range in cm
	directionRange: vec4<f32>,
	// rgb: colour times intensity; w: 1 for a baked light
	radiance: vec4<f32>,
	// x, y: cosines of the inner and outer spot half-angles; z, w: portal half-width and half-height in cm
	cone: vec4<f32>,
	// xyz: a portal's axis; w: 1 for a special light, which reaches only special lit surfaces
	axisU: vec4<f32>,
	axisV: vec4<f32>,
	// rgb: sky light's ground colour times intensity; w: a baked light's first moving-objects shadow view, or -1
	ground: vec4<f32>,
	// x: first shadow view or -1 for none; y: how many views (1 for a spotlight, one per cascade for the sun)
	shadow: vec4<f32>,
	// Far edge of each sun cascade, in cm of depth along the camera's view
	cascades: vec4<f32>
}

// One tile of the shadow atlas: the view-projection it was drawn with; params x: layer, y: texel size in UV of the layer,
// z: normal offset per cm of distance (perspective views), w: constant normal offset in cm (orthographic views);
// tile xy: its corner in UV of the layer, z: its side in UV of the layer;
// soft x, y: near and far distance in cm, z: size of the light in cm (0 for a hard shadow), w: tan of half the view.
struct ShadowView {
	matrix: mat4x4<f32>,
	params: vec4<f32>,
	tile: vec4<f32>,
	soft: vec4<f32>
}

struct SceneLights {
	// x: number of lights; y: 1 when the scene has lights of its own
	header: vec4<f32>,
	// The lighting origin as a float32 and its remainder: light positions and shadow views are relative to it.
	originHigh: vec4<f32>,
	originLow: vec4<f32>,
	views: array<ShadowView, 256>,
	items: array<SceneLight, 64>,
	// Which lamps reach where, so that a pixel goes through those alone: x, z of the grid's corner, a cell's side, its columns; the bits of what reaches everywhere and its rows; and two words of bits to a cell.
	gridPlace: vec4<f32>,
	gridAlways: vec4<u32>,
	grid: array<vec4<u32>, ${g}>
}

// A uniform buffer: every pixel of a draw walks the same lights in the same order, which the constant cache serves at
// once; a storage read would wait on memory for each light, on top of the shadow texture it then samples.
@group(0) @binding(1) var<uniform> sceneLights: SceneLights;
@group(0) @binding(2) var shadowMaps: texture_depth_2d_array;
@group(0) @binding(3) var shadowSampler: sampler_comparison;
// Baked light of static objects: the scene's lightmap atlas, and the lightmap UV of every lightmapped mesh's vertices.
@group(0) @binding(4) var lightmapAtlas: texture_2d<f32>;
@group(0) @binding(5) var lightmapSampler: sampler;
@group(0) @binding(6) var<storage, read> lightmapUvs: array<vec2<f32>>;
// Baked sky occlusion of static objects: r is the sky seen, weighted by facing, g the weight; r / g the share of sky.
@group(0) @binding(7) var lightmapSky: texture_2d<f32>;

const MAX_SCENE_LIGHTS: u32 = 64u;

// Lighting works relative to the lighting origin, which follows the camera in coarse steps (LIGHTING_ORIGIN_STEP), so
// float32 positions stay exact near the camera however far from the world origin it is.
fn lightingCameraPoint() -> vec3<f32> {
	let cameraLow = vec3<f32>(cameraUniform.cameraPosition.w, cameraUniform.rayProjectionB.w, cameraUniform.renderDepthRange.w);
	return (cameraUniform.cameraPosition.xyz - sceneLights.originHigh.xyz) + (cameraLow - sceneLights.originLow.xyz);
}

// A surface point for lighting, from its offset from the camera; worldPos is there for lighting without positions.
fn lightingPoint(viewOffset: vec3<f32>, worldPos: vec3<f32>) -> vec3<f32> {
	return viewOffset + lightingCameraPoint();
}

fn lightingPointFromWorld(world: vec3<f32>) -> vec3<f32> {
	return (world - sceneLights.originHigh.xyz) - sceneLights.originLow.xyz;
}
const INV_TWO_PI: f32 = 0.15915494;
// Light features the pipeline was built with (MESH_LIGHT_FEATURE_*): a scene without portals or baked lights leaves
// their code out, which lets more pixels shade at once. The defaults keep everything, for pipelines that do not set them.
override LIGHT_PORTALS: bool = true;
override LIGHT_BAKED: bool = true;
// A soft shadow taken in full, for a bake that adds its samples up over frames: more taps and no early way out. Live
// frames take the few taps that keep a frame in budget.
override SOFT_SHADOW_FULL: bool = false;

// Fades a light to exactly nothing at its range, so a far light can be skipped without a visible edge.
fn rangeWindow(distanceCm: f32, range: f32) -> f32 {
	let ratio = distanceCm / max(range, 1.0);
	let ratio4 = ratio * ratio * ratio * ratio;
	let window = clamp(1.0 - ratio4, 0.0, 1.0);
	return window * window;
}

// Inverse-square falloff in metres, so intensity is the brightness one metre away.
fn pointFalloff(distanceCm: f32, range: f32) -> f32 {
	let metres = distanceCm * 0.01;
	return rangeWindow(distanceCm, range) / max(metres * metres, 0.0001);
}

// One edge of Lambert's polygon formula: the angle the edge spans, projected onto the surface normal. Edges that run
// through the point (corner vectors almost parallel) add nothing, which keeps a degenerate cross product from making NaN.
fn polygonEdgeIrradiance(edgeStart: vec3<f32>, edgeEnd: vec3<f32>, normal: vec3<f32>) -> f32 {
	let a = edgeStart / max(length(edgeStart), 1e-4);
	let b = edgeEnd / max(length(edgeEnd), 1e-4);
	let edgeNormal = cross(a, b);
	let edgeLength = length(edgeNormal);
	if (edgeLength < 1e-6) {
		return 0.0;
	}
	return acos(clamp(dot(a, b), -1.0, 1.0)) * dot(edgeNormal, normal) / edgeLength;
}

// One edge of a portal's rectangle cut by the surface's plane: the part in front of the surface adds its share. Where the
// edge leaves or enters the front, the crossing is kept for the edge along the plane that closes the cut polygon.
fn portalClippedEdge(start: vec3<f32>, end: vec3<f32>, normal: vec3<f32>, exit: ptr<function, vec3<f32>>, entry: ptr<function, vec3<f32>>) -> f32 {
	let startHeight = dot(start, normal);
	let endHeight = dot(end, normal);
	let startAbove = startHeight > 0.0;
	if (startAbove == (endHeight > 0.0)) {
		return select(0.0, polygonEdgeIrradiance(start, end, normal), startAbove);
	}
	let crossing = mix(start, end, startHeight / (startHeight - endHeight));
	if (startAbove) {
		*exit = crossing;
		return polygonEdgeIrradiance(start, crossing, normal);
	}
	*entry = crossing;
	return polygonEdgeIrradiance(crossing, end, normal);
}

// Exact irradiance of a diffuse surface from a uniformly bright rectangle (Lambert's polygon formula). The rectangle is
// first cut by the surface's own plane: the part behind the surface cannot light it, and without the cut a window that
// reaches below a wall or floor point would be summed wrongly. The cut goes edge by edge, with no arrays: an indexed
// local array lands in slow memory on some GPUs and slows the whole lit shader, portal or not.
fn portalIrradiance(light: SceneLight, worldPos: vec3<f32>, normal: vec3<f32>) -> f32 {
	let center = light.positionKind.xyz;
	let facing = light.directionRange.xyz;
	// The portal shines only out of its front, along the direction it faces.
	if (dot(worldPos - center, facing) <= 0.0) {
		return 0.0;
	}
	let halfU = light.axisU.xyz * light.cone.z;
	let halfV = light.axisV.xyz * light.cone.w;
	let corner0 = center - halfU - halfV - worldPos;
	let corner1 = center + halfU - halfV - worldPos;
	let corner2 = center + halfU + halfV - worldPos;
	let corner3 = center - halfU + halfV - worldPos;
	let heights = vec4<f32>(dot(corner0, normal), dot(corner1, normal), dot(corner2, normal), dot(corner3, normal));
	if (all(heights <= vec4<f32>(0.0))) {
		return 0.0;
	}
	var exit = vec3<f32>(0.0);
	var entry = vec3<f32>(0.0);
	var sum = portalClippedEdge(corner0, corner1, normal, &exit, &entry);
	sum += portalClippedEdge(corner1, corner2, normal, &exit, &entry);
	sum += portalClippedEdge(corner2, corner3, normal, &exit, &entry);
	sum += portalClippedEdge(corner3, corner0, normal, &exit, &entry);
	// A cut rectangle is closed along the plane, from where its outline left the front to where it came back.
	if (any(heights <= vec4<f32>(0.0))) {
		sum += polygonEdgeIrradiance(exit, entry, normal);
	}
	// The corners wind against the facing direction, so light reaching the surface sums negative.
	let window = rangeWindow(distance(worldPos, center), light.directionRange.w);
	return max(0.0, -sum * INV_TWO_PI) * window;
}

// How much of a light reaches a point past what stands between them, from the light's tile of the shadow atlas: four
// filtered comparisons half a texel apart (each one already 2x2 in hardware), a tent over 3x3 texels for the cost of
// four samples, on a point pushed along its normal so a lit face does not shadow itself. The taps stay inside the tile,
// so a neighbouring light's picture never leaks in. Reversed depth: a point is lit when it is at least as close to the
// light as the nearest occluder.
fn shadowFromView(view: ShadowView, worldPos: vec3<f32>, normal: vec3<f32>, distanceToLight: f32) -> f32 {
	let layer = i32(view.params.x + 0.5);
	let pushed = worldPos + normal * (view.params.z * distanceToLight + view.params.w);
	let clip = view.matrix * vec4<f32>(pushed, 1.0);
	if (clip.w <= 0.0) {
		return 1.0;
	}
	let ndc = clip.xyz / clip.w;
	let uv = vec2<f32>(ndc.x * 0.5 + 0.5, -ndc.y * 0.5 + 0.5);
	if (any(uv < vec2<f32>(0.0)) || any(uv > vec2<f32>(1.0))) {
		return 1.0;
	}
	let half = view.params.y * 0.5;
	let inset = view.params.y * 1.5;
	let tileUv = clamp(view.tile.xy + uv * view.tile.z, view.tile.xy + vec2<f32>(inset), view.tile.xy + vec2<f32>(view.tile.z - inset));
	var lit = textureSampleCompareLevel(shadowMaps, shadowSampler, tileUv + vec2<f32>(-half, -half), layer, ndc.z);
	lit += textureSampleCompareLevel(shadowMaps, shadowSampler, tileUv + vec2<f32>(half, -half), layer, ndc.z);
	lit += textureSampleCompareLevel(shadowMaps, shadowSampler, tileUv + vec2<f32>(-half, half), layer, ndc.z);
	lit += textureSampleCompareLevel(shadowMaps, shadowSampler, tileUv + vec2<f32>(half, half), layer, ndc.z);
	return lit * 0.25;
}

// The sun's cascades cover far more ground per texel than a lamp's tile, so a far cascade's texel spans several pixels
// and a narrow filter shows it as steps. Their edges are filtered wider: a 5x5 tent from nine filtered comparisons with
// Castaño's weights and offsets (as in The Witness), the taps kept three texels inside the tile.
fn sunShadowFromView(view: ShadowView, worldPos: vec3<f32>, normal: vec3<f32>) -> f32 {
	let layer = i32(view.params.x + 0.5);
	let pushed = worldPos + normal * view.params.w;
	let clip = view.matrix * vec4<f32>(pushed, 1.0);
	if (clip.w <= 0.0) {
		return 1.0;
	}
	let ndc = clip.xyz / clip.w;
	let uv = vec2<f32>(ndc.x * 0.5 + 0.5, -ndc.y * 0.5 + 0.5);
	if (any(uv < vec2<f32>(0.0)) || any(uv > vec2<f32>(1.0))) {
		return 1.0;
	}
	let texel = view.params.y;
	let inset = texel * 3.0;
	let tileUv = clamp(view.tile.xy + uv * view.tile.z, view.tile.xy + vec2<f32>(inset), view.tile.xy + vec2<f32>(view.tile.z - inset));
	let position = tileUv / texel;
	let base = floor(position + 0.5);
	let st = position + 0.5 - base;
	let origin = (base - 0.5) * texel;
	let w0 = 4.0 - 3.0 * st;
	let w2 = 1.0 + 3.0 * st;
	let o0 = ((3.0 - 2.0 * st) / w0 - 2.0) * texel;
	let o1 = ((3.0 + st) / 7.0) * texel;
	let o2 = (st / w2 + 2.0) * texel;
	var lit = w0.x * w0.y * textureSampleCompareLevel(shadowMaps, shadowSampler, origin + vec2<f32>(o0.x, o0.y), layer, ndc.z);
	lit += 7.0 * w0.y * textureSampleCompareLevel(shadowMaps, shadowSampler, origin + vec2<f32>(o1.x, o0.y), layer, ndc.z);
	lit += w2.x * w0.y * textureSampleCompareLevel(shadowMaps, shadowSampler, origin + vec2<f32>(o2.x, o0.y), layer, ndc.z);
	lit += w0.x * 7.0 * textureSampleCompareLevel(shadowMaps, shadowSampler, origin + vec2<f32>(o0.x, o1.y), layer, ndc.z);
	lit += 49.0 * textureSampleCompareLevel(shadowMaps, shadowSampler, origin + vec2<f32>(o1.x, o1.y), layer, ndc.z);
	lit += w2.x * 7.0 * textureSampleCompareLevel(shadowMaps, shadowSampler, origin + vec2<f32>(o2.x, o1.y), layer, ndc.z);
	lit += w0.x * w2.y * textureSampleCompareLevel(shadowMaps, shadowSampler, origin + vec2<f32>(o0.x, o2.y), layer, ndc.z);
	lit += 7.0 * w2.y * textureSampleCompareLevel(shadowMaps, shadowSampler, origin + vec2<f32>(o1.x, o2.y), layer, ndc.z);
	lit += w2.x * w2.y * textureSampleCompareLevel(shadowMaps, shadowSampler, origin + vec2<f32>(o2.x, o2.y), layer, ndc.z);
	return lit / 144.0;
}

// The sun's shadow a static surface baked into its lightmap, for where the cascades do not reach; negative elsewhere.
var<private> bakedSunVisibility: f32 = -1.0;

// The sun's shadow from its cascades, chosen by how deep the point lies along the camera's view. Over the last share of
// each cascade it blends into the next one, so the step to a coarser picture is not a visible line; the last cascade
// fades out the same way towards the shadow distance, past which a static surface keeps its baked shadow and anything
// else is lit.
fn sunShadow(light: SceneLight, firstView: u32, worldPos: vec3<f32>, normal: vec3<f32>) -> f32 {
	let depth = dot(worldPos - lightingCameraPoint(), cameraUniform.cameraForward.xyz);
	let beyond = select(1.0, bakedSunVisibility, bakedSunVisibility >= 0.0);
	if (depth > light.cascades.z) {
		return beyond;
	}
	var cascade = 0u;
	var sliceNear = 0.0;
	var sliceFar = light.cascades.x;
	if (depth > light.cascades.y) {
		cascade = 2u;
		sliceNear = light.cascades.y;
		sliceFar = light.cascades.z;
	} else if (depth > light.cascades.x) {
		cascade = 1u;
		sliceNear = light.cascades.x;
		sliceFar = light.cascades.y;
	}
	let view = min(firstView + cascade, 255u);
	let shadow = sunShadowFromView(sceneLights.views[view], worldPos, normal);
	let blendStart = sliceFar - (sliceFar - sliceNear) * ${v.toFixed(2)};
	if (depth <= blendStart) {
		return shadow;
	}
	var next = beyond;
	if (cascade < 2u) {
		next = sunShadowFromView(sceneLights.views[min(view + 1u, 255u)], worldPos, normal);
	}
	return mix(shadow, next, smoothstep(blendStart, sliceFar, depth));
}

// Distance along a perspective shadow view from its reversed depth, d = n f / (z (f - n) + n), and back.
fn shadowViewDistance(view: ShadowView, depth: f32) -> f32 {
	return view.soft.x * view.soft.y / (depth * (view.soft.y - view.soft.x) + view.soft.x);
}

fn shadowViewDepth(view: ShadowView, distanceCm: f32) -> f32 {
	return (view.soft.x * view.soft.y / max(distanceCm, view.soft.x) - view.soft.x) / (view.soft.y - view.soft.x);
}

// Point i of n on a Vogel spiral over the unit disc, turned by an angle: evenly spread taps with no grid to show.
fn vogelDisc(index: u32, count: u32, turn: f32) -> vec2<f32> {
	let radius = sqrt((f32(index) + 0.5) / f32(count));
	let angle = f32(index) * 2.39996323 + turn;
	return vec2<f32>(cos(angle), sin(angle)) * radius;
}

// The pixel being shaded, for the turn of a soft shadow's taps; negative where there is none (a bake, a preview).
var<private> shadowPixel: vec2<f32> = vec2<f32>(-1.0);

fn setShadowPixel(pixel: vec2<f32>) {
	shadowPixel = pixel;
}

// A turn per point, so neighbouring points sample the disc differently and the few taps of a soft shadow read as fine
// grain instead of steps. On screen it follows the pixel (interleaved gradient noise): an even grain at any distance
// and angle, where a hash of the position would stretch into streaks on a surface seen edge-on. Off screen it follows
// the position.
fn shadowTurn(worldPos: vec3<f32>) -> f32 {
	if (shadowPixel.x >= 0.0) {
		return fract(52.9829189 * fract(dot(shadowPixel, vec2<f32>(0.06711056, 0.00583715)))) * 6.28318531;
	}
	return fract(52.9829189 * fract(dot(floor(worldPos * 4.0), vec3<f32>(0.06711056, 0.00583715, 0.0137)))) * 6.28318531;
}

// A soft shadow from a light with a size (a window), percentage-closer soft shadows: first the occluders between the
// point and the light are found in a patch as wide as the light looks from there, then the comparisons are spread over
// the penumbra those occluders make, the light's size times how far the point lies behind them. A point right under its
// occluder stays sharp, one far behind blurs. Each tap is compared against the receiving surface's own depth at that tap,
// as far as its slope moves it, so a wide filter does not shade a lit floor by itself.
fn softShadowFromView(view: ShadowView, worldPos: vec3<f32>, normal: vec3<f32>, toLight: vec3<f32>, distanceToLight: f32) -> f32 {
	let layer = i32(view.params.x + 0.5);
	let pushed = worldPos + normal * (view.params.z * distanceToLight + view.params.w);
	let clip = view.matrix * vec4<f32>(pushed, 1.0);
	if (clip.w <= 0.0) {
		return 1.0;
	}
	let ndc = clip.xyz / clip.w;
	let uv = vec2<f32>(ndc.x * 0.5 + 0.5, -ndc.y * 0.5 + 0.5);
	if (any(uv < vec2<f32>(0.0)) || any(uv > vec2<f32>(1.0))) {
		return 1.0;
	}
	let texel = view.params.y;
	let tileMin = view.tile.xy + vec2<f32>(texel * 1.5);
	let tileMax = view.tile.xy + vec2<f32>(view.tile.z - texel * 1.5);
	let center = clamp(view.tile.xy + uv * view.tile.z, tileMin, tileMax);
	let receiver = shadowViewDistance(view, ndc.z);
	// UV of the layer per cm across the view at the receiver's distance.
	let uvPerCm = view.tile.z / (receiver * 2.0 * view.soft.w);
	let facing = max(dot(normal, toLight), 0.1);
	let slope = min(sqrt(max(1.0 - facing * facing, 0.0)) / facing, 10.0);
	let layerSize = vec2<f32>(textureDimensions(shadowMaps));
	let searchRadius = clamp(view.soft.z * 0.5 * uvPerCm, texel, view.tile.z * 0.05);
	let turn = shadowTurn(worldPos);
	let blockerTaps = select(16u, 64u, SOFT_SHADOW_FULL);
	let filterTaps = select(32u, 96u, SOFT_SHADOW_FULL);
	// The even taps first, over the whole disc: a point where they find no occluder at all is lit (most lit points are),
	// and the odd taps are only searched where something stands between. Taken in full, all are searched: a few taps
	// missing a small occluder in a wide penumbra is what speckles it.
	var blockerSum = 0.0;
	var blockerCount = 0.0;
	for (var sweep = 0u; sweep < 2u; sweep = sweep + 1u) {
		for (var index = sweep; index < blockerTaps; index = index + 2u) {
			let offset = vogelDisc(index, blockerTaps, turn) * searchRadius;
			let tap = clamp(center + offset, tileMin, tileMax);
			let occluder = shadowViewDistance(view, textureLoad(shadowMaps, vec2<i32>(tap * layerSize), layer, 0));
			if (occluder < receiver - length(offset) / uvPerCm * slope - 1.0) {
				blockerSum = blockerSum + occluder;
				blockerCount = blockerCount + 1.0;
			}
		}
		if (blockerCount < 0.5 && (sweep == 1u || !SOFT_SHADOW_FULL)) {
			return 1.0;
		}
	}
	let blocker = blockerSum / blockerCount;
	let penumbra = view.soft.z * (receiver - blocker) / max(blocker, 1.0);
	let radius = clamp(penumbra * 0.5 * uvPerCm, texel, view.tile.z * 0.08);
	// The even taps first, spread over the whole disc: when they all agree, the point lies wholly in or out of the shadow
	// (most points do) and the odd taps would change nothing, so only a penumbra pays for all 32.
	var lit = 0.0;
	let half = f32(filterTaps / 2u);
	for (var sweep = 0u; sweep < 2u; sweep = sweep + 1u) {
		for (var index = sweep; index < filterTaps; index = index + 2u) {
			let offset = vogelDisc(index, filterTaps, turn) * radius;
			let tap = clamp(center + offset, tileMin, tileMax);
			let reference = shadowViewDepth(view, receiver - length(offset) / uvPerCm * slope);
			lit = lit + textureSampleCompareLevel(shadowMaps, shadowSampler, tap, layer, reference);
		}
		if (sweep == 0u && !SOFT_SHADOW_FULL && (lit < 0.001 || lit > half - 0.001)) {
			return lit / half;
		}
	}
	return lit / f32(filterTaps);
}

// The face of a point light's six that sees a point: the largest axis of the light-to-point vector, + before -.
fn pointShadowFace(fromLight: vec3<f32>) -> u32 {
	let size = abs(fromLight);
	if (size.x >= size.y && size.x >= size.z) {
		return select(1u, 0u, fromLight.x >= 0.0);
	}
	if (size.y >= size.z) {
		return select(3u, 2u, fromLight.y >= 0.0);
	}
	return select(5u, 4u, fromLight.z >= 0.0);
}

// How much of a point light or spotlight reaches a surface before shadows: facing, falloff and the cone.
fn pointSpotAmount(light: SceneLight, worldPos: vec3<f32>, normal: vec3<f32>) -> f32 {
	let toLight = light.positionKind.xyz - worldPos;
	let distanceCm = length(toLight);
	if (distanceCm >= light.directionRange.w) {
		return 0.0;
	}
	let direction = toLight / max(distanceCm, 0.0001);
	var amount = max(dot(normal, direction), 0.0) * pointFalloff(distanceCm, light.directionRange.w);
	if (u32(light.positionKind.w + 0.5) == 1u) {
		let cosOuter = light.cone.y;
		let cosInner = max(light.cone.x, cosOuter + 0.0001);
		amount *= smoothstep(cosOuter, cosInner, dot(-direction, light.directionRange.xyz));
	}
	return amount;
}

// Picks the light's shadow view: a spotlight and a portal have one; a point light six, chosen by the largest axis of the
// light-to-point vector; the sun one per cascade (see sunShadow). A view with a light size gives a soft shadow.
fn lightShadow(light: SceneLight, worldPos: vec3<f32>, normal: vec3<f32>) -> f32 {
	if (light.shadow.x < -0.5 || light.shadow.y < 0.5) {
		return 1.0;
	}
	var view = u32(light.shadow.x + 0.5);
	if (light.shadow.y > 5.5) {
		view = view + pointShadowFace(worldPos - light.positionKind.xyz);
	} else if (light.shadow.y > 1.5) {
		return sunShadow(light, view, worldPos, normal);
	}
	let shadowView = sceneLights.views[min(view, 255u)];
	let distanceToLight = distance(worldPos, light.positionKind.xyz);
	// Only a portal's view has a light size.
	if (LIGHT_PORTALS && shadowView.soft.z > 0.5) {
		return softShadowFromView(shadowView, worldPos, normal, (light.positionKind.xyz - worldPos) / max(distanceToLight, 1e-3), distanceToLight);
	}
	return shadowFromView(shadowView, worldPos, normal, distanceToLight);
}

// Rolls bright scene light off smoothly instead of clipping it to white (Narkowicz's fit of ACES), then into the screen's curve (sRGB, gamma
// 2.2): the light is worked out in linear light, what is given as a colour taken out of the curve first. Without it a dark surface's light went to
// the screen as it was and showed black. The studio light stays as it always was, so scenes without lights of their own keep their look.
fn toneMapSceneColor(color: vec3<f32>) -> vec3<f32> {
	if (sceneLights.header.y < 0.5) {
		return color;
	}
	let mapped = (color * (2.51 * color + 0.03)) / (color * (2.43 * color + 0.59) + 0.14);
	return pow(clamp(mapped, vec3<f32>(0.0), vec3<f32>(1.0)), vec3<f32>(1.0 / 2.2));
}

fn sceneIrradiance(worldPos: vec3<f32>, normal: vec3<f32>) -> vec3<f32> {
	return sceneIrradianceOf(worldPos, normal, LIGHTS_ALL, 1.0);
}

// Where a vertex of a lightmapped object samples its lightmap: its UV in the object's square of the atlas.
fn lightmapVertexUv(enabled: f32, uvBase: f32, square: vec4<f32>, vertexIndex: u32) -> vec2<f32> {
	if (enabled < 0.5) {
		return vec2<f32>(0.0);
	}
	return square.zw + lightmapUvs[u32(uvBase + 0.5) + vertexIndex] * square.xy;
}

// Light reaching a surface: a static object takes its baked lights from its lightmap and adds the rest live.
// The sky of the scene in a direction (its light): up towards its colour, down towards the ground's. Black with no sky in the scene.
fn sceneSkyLight(direction: vec3<f32>) -> vec3<f32> {
	if (sceneLights.header.y < 0.5) {
		return mix(vec3<f32>(0.2), vec3<f32>(0.62, 0.68, 0.76), clamp(normalize(direction).y * 0.5 + 0.5, 0.0, 1.0));
	}
	let count = min(u32(sceneLights.header.x), MAX_SCENE_LIGHTS);
	for (var index = 0u; index < count; index = index + 1u) {
		let light = sceneLights.items[index];
		if (u32(light.positionKind.w + 0.5) == 3u) {
			return mix(light.ground.rgb, light.radiance.rgb, clamp(normalize(direction).y * 0.5 + 0.5, 0.0, 1.0));
		}
	}
	return vec3<f32>(0.0);
}

// The Sky color node's: the sky's light as a colour (in the screen's curve, unclamped: the material takes its colours out of it again).
fn sceneSkyColor(direction: vec3<f32>) -> vec3<f32> {
	let light = sceneSkyLight(direction);
	return select(light, pow(max(light, vec3<f32>(0.0)), vec3<f32>(1.0 / 2.2)), sceneLights.header.y >= 0.5);
}

fn surfaceIrradiance(worldPos: vec3<f32>, normal: vec3<f32>, lightmapUv: vec2<f32>, lightmapped: f32) -> vec3<f32> {
	// A lightmap holds what ordinary lights left: a special lit surface takes its light live.
	if (lightmapped < 0.5 || materialSpecialLit) {
		return sceneIrradiance(worldPos, normal);
	}
	let baked = textureSampleLevel(lightmapAtlas, lightmapSampler, lightmapUv, 0.0).rgb;
	let sky = textureSampleLevel(lightmapSky, lightmapSampler, lightmapUv, 0.0).rgb;
	let skyVisibility = select(1.0, clamp(sky.x / sky.y, 0.0, 1.0), sky.y > 0.001);
	// The third channel holds 1 plus the baked sun's share, 0 until the sun was baked.
	bakedSunVisibility = select(-1.0, clamp(sky.z - 1.0, 0.0, 1.0), sky.z > 0.5);
	let irradiance = max(baked - movingShadowLoss(worldPos, normal), vec3<f32>(0.0)) + sceneIrradianceOf(worldPos, normal, LIGHTS_LIVE, skyVisibility);
	bakedSunVisibility = -1.0;
	return irradiance;
}

// The lights that can reach this point, as bits: what reaches everywhere, and the lamps reaching the cell of the grid it
// is in. A lamp not reaching it would give it nothing anyway.
fn reachingLights(worldPos: vec3<f32>) -> vec2<u32> {
	var reaching = sceneLights.gridAlways.xy;
	let cell = floor((worldPos.xz - sceneLights.gridPlace.xy) / sceneLights.gridPlace.z);
	if (cell.x >= 0.0 && cell.y >= 0.0 && cell.x < sceneLights.gridPlace.w && u32(cell.y) < sceneLights.gridAlways.z) {
		let at = u32(cell.y * sceneLights.gridPlace.w + cell.x);
		let pair = sceneLights.grid[at >> 1u];
		reaching = reaching | select(pair.xy, pair.zw, (at & 1u) == 1u);
	}
	return reaching;
}

// The light a static surface loses where moving objects block baked lights: its lightmap holds the light with only the
// static shadows, so each baked light's share is taken away again where its moving-objects shadow falls. Lights with
// no moving object within reach are skipped, and only those reaching the point are looked at, not all of the scene's.
fn movingShadowLoss(worldPos: vec3<f32>, normal: vec3<f32>) -> vec3<f32> {
	var loss = vec3<f32>(0.0);
	if (!LIGHT_BAKED) {
		return loss;
	}
	let reaching = reachingLights(worldPos);
	for (var word = 0u; word < 2u; word = word + 1u) {
	for (var bits = reaching[word]; bits != 0u; bits = bits & (bits - 1u)) {
		let index = countTrailingZeros(bits) + word * 32u;
		let light = sceneLights.items[index];
		if (light.radiance.w < 0.5 || light.ground.w < -0.5) {
			continue;
		}
		var view = u32(light.ground.w + 0.5);
		let kind = u32(light.positionKind.w + 0.5);
		if (kind == 0u) {
			view = view + pointShadowFace(worldPos - light.positionKind.xyz);
		}
		let shadowView = sceneLights.views[min(view, 255u)];
		if (shadowView.tile.w < 0.5) {
			continue;
		}
		var amount = 0.0;
		if (kind == 5u) {
			if (LIGHT_PORTALS) {
				amount = portalIrradiance(light, worldPos, normal);
			}
		} else {
			amount = pointSpotAmount(light, worldPos, normal);
		}
		if (amount <= 0.0) {
			continue;
		}
		let visible = shadowFromView(shadowView, worldPos, normal, distance(worldPos, light.positionKind.xyz));
		loss += light.radiance.rgb * amount * (1.0 - visible);
	}
	}
	return loss;
}

const LIGHTS_ALL: u32 = 0u;
// Every light but the baked ones, for a static surface whose lightmap holds those.
const LIGHTS_LIVE: u32 = 1u;
// The baked lights alone, for baking: sky, ambient and the sun stay live.
const LIGHTS_BAKED: u32 = 2u;

// skyVisibility scales the sky and the ambient fill: the share of the sky a static surface sees, 1 elsewhere.
fn sceneIrradianceOf(worldPos: vec3<f32>, normal: vec3<f32>, which: u32, skyVisibility: f32) -> vec3<f32> {
	// What stands over it and what it is sunk in, both.
	let openness = skyVisibility * materialOcclusion;
	if (sceneLights.header.y < 0.5) {
		if (which == LIGHTS_BAKED) {
			return vec3<f32>(0.0);
		}
		return studioLighting(normal);
	}
	var total = vec3<f32>(0.0);
	let reaching = reachingLights(worldPos);
	for (var word = 0u; word < 2u; word = word + 1u) {
		for (var bits = reaching[word]; bits != 0u; bits = bits & (bits - 1u)) {
		let index = countTrailingZeros(bits) + word * 32u;
		let light = sceneLights.items[index];
		let kind = u32(light.positionKind.w + 0.5);
		let baked = light.radiance.w > 0.5;
		if ((which == LIGHTS_LIVE && baked) || (which == LIGHTS_BAKED && !baked)) {
			continue;
		}
		if ((light.axisU.w > 0.5) != materialSpecialLit) {
			continue;
		}
		let radiance = light.radiance.rgb;
		if (kind == 4u) {
			total += radiance * openness;
			addEnvironmentSpecular(normal, radiance * openness);
		} else if (kind == 3u) {
			total += mix(light.ground.rgb, radiance, normal.y * 0.5 + 0.5) * openness;
			// The sky as seen in the mirror direction: up towards the sky colour, down towards the ground's.
			let mirror = reflect(-materialView, normal);
			addEnvironmentSpecular(normal, mix(light.ground.rgb, radiance, clamp(mirror.y * 0.5 + 0.5, 0.0, 1.0)) * openness);
		} else {
			// The sun, a portal, a point light or a spotlight: how much reaches the surface first, then one shadow lookup
			// for all of them. One call site keeps the shadow code in the shader once instead of once per kind.
			var amount = 0.0;
			var direction = -light.directionRange.xyz;
			if (kind == 2u) {
				amount = max(dot(normal, direction), 0.0);
			} else if (kind == 5u) {
				if (LIGHT_PORTALS) {
					amount = portalIrradiance(light, worldPos, normal);
				}
			} else {
				amount = pointSpotAmount(light, worldPos, normal);
				direction = normalize(light.positionKind.xyz - worldPos);
			}
			if (amount <= 0.0) {
				continue;
			}
			let incoming = radiance * amount * lightShadow(light, worldPos, normal);
			total += incoming;
			// A portal's light comes from all over its window, so it has no single direction to reflect.
			if (kind != 5u) {
				addDirectSpecular(normal, direction, incoming);
			}
		}
		}
	}
	return total;
}
`,bufferFloats:_,shadowMapLayers:4,shadowMapSize:f,shadowCameraStride:128,shaderConstants:ae,createCollector:()=>{let e=new G;return{data:e.data,shadowCameras:e.shadowCameras,shadowTiles:e.shadowTiles,shadowViewReach:e.shadowViewReach,lightingOrigin:e.lightingOrigin,shadowViewCasters:e.shadowViewCasters,setDynamicCasterPresence:(t,n)=>e.setDynamicCasterPresence(t,n),collect:(t,n,r)=>e.collect(t,n,r),getRevision:()=>e.getRevision(),getShadowCount:()=>e.getShadowCount(),getShadowPageCount:()=>e.getShadowPageCount(),getBakedRevision:()=>e.getBakedRevision(),getSkyOcclusionDistance:()=>e.getSkyOcclusionDistance(),getBakedSunDirection:()=>e.getBakedSunDirection(),getShaderFeatures:()=>e.getShaderFeatures()}}},ie=[];function ae(e){return ie[e]??=Object.freeze({LIGHT_PORTALS:e&1?1:0,LIGHT_BAKED:e&2?1:0})}function oe(){c(re)}export{oe as installSceneLighting};
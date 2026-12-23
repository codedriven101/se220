import{E as e,H as t,R as n,S as r,Y as i,_ as a,_t as o,ht as s,v as c}from"./modules/shiki-CX_6cekC.js";import{t as l}from"./slidev/default-d7loD7tt.js";import{Q as u,Z as d,ut as f}from"./index-BW43Yntq.js";var p=f({__name:`_build-1.md__slidev_38`,setup(f){let{$slidev:p,$nav:m,$clicksContext:h,$clicks:g,$page:_,$renderContext:v,$frontmatter:y}=u();return h.setup(),(u,f)=>{let p=t(`AsmSim`);return n(),c(l,o(e(s(d)(s(y),37))),{default:i(()=>[f[0]||=a(`div`,{class:`lab`},`實作 5`,-1),f[1]||=a(`h1`,null,`組合語言程式設計`,-1),r(p,{height:310,initial:`MOV AX, 0   ; 總和
MOV CX, 5   ; 計數器
loop:
  ADD AX, CX
  DEC CX
  JNZ loop
OUT AX
HLT`}),f[2]||=a(`ol`,{class:`steps`,style:{"font-size":`1rem`,"line-height":`1.3`,"margin-top":`.4rem`,display:`grid`,"grid-template-columns":`1fr 1fr`,"column-gap":`1.5rem`}},[a(`li`,null,`單步執行範例，觀察 CX 與 ZF，說明迴圈何時結束`),a(`li`,null,`修改範例，計算 1 + 2 + … + 10`),a(`li`,null,`計算 200 + 100，觀察 AX 與 CF 並說明原因`),a(`li`,null,`進階：沒有乘法指令，用迴圈計算 6 × 7`)],-1)]),_:1},16)}}},[[`__scopeId`,`data-v-c6576c6b`]]);export{p as default};
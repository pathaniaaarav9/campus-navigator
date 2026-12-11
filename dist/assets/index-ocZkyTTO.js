(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={name:`Academic & Science Complex`,code:`ASC-01`,totalFloors:2,floorLevels:[4,5],dimensions:{width:1e3,height:620},scaleMetersPerPx:.12,floorHeightMeters:4.2},t=[{id:`balcony-1`,x:355,y:195,width:45,height:140,label:`Balcony 1`},{id:`balcony-2`,x:535,y:195,width:40,height:140,label:`Balcony 2`},{id:`balcony-3`,x:695,y:195,width:45,height:140,label:`Balcony 3`}],n=[{id:`stair-west`,name:`West Stairs`,code:`ST-W`,type:`stairs`,x:80,y:310,nodePrefix:`c-stairs-w`,floors:[4,5],accessible:!1,description:`Pedestrian stairs at the west wing corner`},{id:`elevator-west`,name:`West Elevator`,code:`EL-W`,type:`elevator`,x:130,y:200,nodePrefix:`c-lift-w`,floors:[4,5],accessible:!0,description:`Accessible elevator at the northwest corridor`},{id:`elevator-sw`,name:`South-West Elevator`,code:`EL-SW`,type:`elevator`,x:370,y:420,nodePrefix:`c-lift-sw`,floors:[4,5],accessible:!0,description:`South-West wing passenger elevator`},{id:`stair-south-w`,name:`South Protrusion Stairs (West)`,code:`ST-SW`,type:`stairs`,x:440,y:490,nodePrefix:`c-stairs-sw`,floors:[4,5],accessible:!1,description:`Stairs in south protrusion (west bay)`},{id:`stair-south-e`,name:`South Protrusion Stairs (East)`,code:`ST-SE`,type:`stairs`,x:555,y:490,nodePrefix:`c-stairs-se`,floors:[4,5],accessible:!1,description:`Stairs in south protrusion (east bay)`},{id:`elevator-se`,name:`South-East Elevator`,code:`EL-SE`,type:`elevator`,x:615,y:420,nodePrefix:`c-lift-se`,floors:[4,5],accessible:!0,description:`South-East wing passenger elevator`}];function r(e){let t=e;return[{id:`room-${t}45`,number:`${t}45`,name:`Classroom ${t}45`,category:`Classroom`,floor:e,x:210,y:55,width:100,height:90,door:{x:260,y:145},description:`Classroom ${t}45 on level ${e}`,capacity:45,tags:[`classroom`,`lecture`,`hall`,`${t}45`]},{id:`room-${t}46`,number:`${t}46`,name:`Classroom ${t}46`,category:`Classroom`,floor:e,x:315,y:55,width:125,height:90,door:{x:375,y:145},description:`Classroom ${t}46 on level ${e}`,capacity:55,tags:[`classroom`,`lecture`,`hall`,`${t}46`]},{id:`room-${t}47`,number:`${t}47`,name:`Classroom ${t}47`,category:`Classroom`,floor:e,x:445,y:55,width:75,height:90,door:{x:480,y:145},description:`Centerline Classroom ${t}47`,capacity:35,tags:[`classroom`,`lecture`,`${t}47`]},{id:`room-${t}49`,number:`${t}49`,name:`Classroom ${t}49`,category:`Classroom`,floor:e,x:525,y:55,width:80,height:90,door:{x:565,y:145},description:`Classroom ${t}49 on level ${e}`,capacity:40,tags:[`classroom`,`lecture`,`${t}49`]},{id:`room-${t}50`,number:`${t}50`,name:`Classroom ${t}50`,category:`Classroom`,floor:e,x:610,y:55,width:100,height:90,door:{x:660,y:145},description:`Classroom ${t}50 on level ${e}`,capacity:50,tags:[`classroom`,`lecture`,`${t}50`]},{id:`room-${t}-washroom`,number:`WASH`,name:`Washrooms Level ${e}`,category:`Restroom`,floor:e,x:715,y:55,width:70,height:90,door:{x:745,y:145},description:`Men's & Women's washrooms on level ${e}`,capacity:10,tags:[`washroom`,`restroom`,`toilet`,`wc`,`bathroom`]},{id:`room-${t}-sitting-west`,number:`SA-W`,name:`West Sitting Area`,category:`Amenity`,floor:e,x:210,y:195,width:140,height:140,door:{x:275,y:195},additionalDoors:[{x:275,y:335},{x:210,y:265}],description:`Spacious communal sitting and lounge area`,capacity:35,tags:[`sitting`,`lounge`,`seating`,`study`,`chairs`]},{id:`room-${t}48`,number:`${t}48`,name:`Classroom ${t}48 (Central Hall)`,category:`Classroom`,floor:e,x:440,y:195,width:90,height:140,door:{x:485,y:195},additionalDoors:[{x:485,y:335}],description:`Central Hall Classroom ${t}48 with dual corridor access`,capacity:60,tags:[`classroom`,`room`,`hall`,`${t}48`]},{id:`room-${t}-sitting-east`,number:`SA-E`,name:`East Sitting Area`,category:`Amenity`,floor:e,x:615,y:195,width:75,height:140,door:{x:650,y:195},additionalDoors:[{x:650,y:335}],description:`Quiet sitting bay between central routes`,capacity:15,tags:[`sitting`,`lounge`,`seating`,`study`]},{id:`room-${t}42`,number:`${t}42`,name:`Classroom ${t}42`,category:`Classroom`,floor:e,x:230,y:385,width:100,height:85,door:{x:280,y:385},description:`Classroom ${t}42 on level ${e}`,capacity:45,tags:[`classroom`,`lecture`,`${t}42`]},{id:`room-${t}40a`,number:`${t}40A`,name:`Classroom ${t}40A`,category:`Classroom`,floor:e,x:470,y:430,width:60,height:140,door:{x:500,y:430},description:`Classroom ${t}40A in South Wing Protrusion`,capacity:35,tags:[`classroom`,`lecture`,`${t}40a`,`${t}40A`]},{id:`room-${t}38`,number:`${t}38`,name:`Classroom ${t}38`,category:`Classroom`,floor:e,x:655,y:385,width:65,height:85,door:{x:685,y:385},description:`Classroom ${t}38 on level ${e}`,capacity:30,tags:[`classroom`,`lecture`,`${t}38`]},{id:`room-${t}37`,number:`${t}37`,name:`Classroom ${t}37`,category:`Classroom`,floor:e,x:725,y:385,width:65,height:85,door:{x:755,y:385},description:`Classroom ${t}37 on level ${e}`,capacity:30,tags:[`classroom`,`lecture`,`${t}37`]}]}var i=[{level:4,name:`Fourth Floor`,shortName:`FL.04`,subtitle:`Classrooms 445-450, 448, 442, 440A, 438, 437, Sitting Areas, Balconies & Routes`,themeColor:`#1C1917`,rooms:r(4)},{level:5,name:`Fifth Floor`,shortName:`FL.05`,subtitle:`Classrooms 545-550, 548, 542, 540A, 538, 537, Sitting Areas, Balconies & Routes`,themeColor:`#D97706`,rooms:r(5)}];function a(e){let t=e;return{nodes:[{id:`c-n-210-f${t}`,x:210,y:170,floor:t,label:`North-West Corridor Junction`},{id:`c-n-260-f${t}`,x:260,y:170,floor:t,label:`Room ${t}45 Entrance`},{id:`c-n-375-f${t}`,x:375,y:170,floor:t,label:`Room ${t}46 Entrance`},{id:`c-n-420-f${t}`,x:420,y:170,floor:t,label:`Route 1 North Portal`},{id:`c-n-480-f${t}`,x:480,y:170,floor:t,label:`Room ${t}47 & ${t}48 North Entrance`},{id:`c-n-565-f${t}`,x:565,y:170,floor:t,label:`Room ${t}49 Entrance`},{id:`c-n-595-f${t}`,x:595,y:170,floor:t,label:`Route 2 North Portal`},{id:`c-n-660-f${t}`,x:660,y:170,floor:t,label:`Room ${t}50 Entrance`},{id:`c-n-745-f${t}`,x:745,y:170,floor:t,label:`Washrooms Entrance`},{id:`c-n-760-f${t}`,x:760,y:170,floor:t,label:`Route 3 North Portal`},{id:`c-n-790-f${t}`,x:790,y:170,floor:t,label:`North-East Corridor Junction`},{id:`c-s-210-f${t}`,x:210,y:360,floor:t,label:`South-West Corridor Junction`},{id:`c-s-280-f${t}`,x:280,y:360,floor:t,label:`Room ${t}42 Entrance`},{id:`c-lift-sw-f${t}`,x:370,y:360,floor:t,label:`South-West Elevator Lobby`},{id:`c-s-420-f${t}`,x:420,y:360,floor:t,label:`Route 1 South Portal`},{id:`c-stairs-sw-f${t}`,x:440,y:360,floor:t,label:`South-West Stairs Access`},{id:`c-s-485-f${t}`,x:485,y:360,floor:t,label:`Room ${t}48 South Entrance`},{id:`c-s-500-f${t}`,x:500,y:360,floor:t,label:`Room ${t}40A Entrance`},{id:`c-stairs-se-f${t}`,x:555,y:360,floor:t,label:`South-East Stairs Access`},{id:`c-s-595-f${t}`,x:595,y:360,floor:t,label:`Route 2 South Portal`},{id:`c-lift-se-f${t}`,x:615,y:360,floor:t,label:`South-East Elevator Lobby`},{id:`c-s-685-f${t}`,x:685,y:360,floor:t,label:`Room ${t}38 Entrance`},{id:`c-s-755-f${t}`,x:755,y:360,floor:t,label:`Room ${t}37 Entrance`},{id:`c-s-760-f${t}`,x:760,y:360,floor:t,label:`Route 3 South Portal`},{id:`c-s-790-f${t}`,x:790,y:360,floor:t,label:`South-East Corridor Junction`},{id:`c-lift-w-f${t}`,x:130,y:200,floor:t,label:`West Elevator Landing`},{id:`c-stairs-w-f${t}`,x:80,y:310,floor:t,label:`West Stairs Corner Landing`},{id:`c-e-mid-f${t}`,x:860,y:310,floor:t,label:`East Wing Outer Corridor`},{id:`c-stairs-sw-land-f${t}`,x:440,y:490,floor:t,label:`South-West Stairs Bay`},{id:`c-stairs-se-land-f${t}`,x:555,y:490,floor:t,label:`South-East Stairs Bay`}],edges:[[`c-n-210-f${t}`,`c-n-260-f${t}`],[`c-n-260-f${t}`,`c-n-375-f${t}`],[`c-n-375-f${t}`,`c-n-420-f${t}`],[`c-n-420-f${t}`,`c-n-480-f${t}`],[`c-n-480-f${t}`,`c-n-565-f${t}`],[`c-n-565-f${t}`,`c-n-595-f${t}`],[`c-n-595-f${t}`,`c-n-660-f${t}`],[`c-n-660-f${t}`,`c-n-745-f${t}`],[`c-n-745-f${t}`,`c-n-760-f${t}`],[`c-n-760-f${t}`,`c-n-790-f${t}`],[`c-s-210-f${t}`,`c-s-280-f${t}`],[`c-s-280-f${t}`,`c-lift-sw-f${t}`],[`c-lift-sw-f${t}`,`c-s-420-f${t}`],[`c-s-420-f${t}`,`c-stairs-sw-f${t}`],[`c-stairs-sw-f${t}`,`c-s-485-f${t}`],[`c-s-485-f${t}`,`c-s-500-f${t}`],[`c-s-500-f${t}`,`c-stairs-se-f${t}`],[`c-stairs-se-f${t}`,`c-s-595-f${t}`],[`c-s-595-f${t}`,`c-lift-se-f${t}`],[`c-lift-se-f${t}`,`c-s-685-f${t}`],[`c-s-685-f${t}`,`c-s-755-f${t}`],[`c-s-755-f${t}`,`c-s-760-f${t}`],[`c-s-760-f${t}`,`c-s-790-f${t}`],[`c-n-420-f${t}`,`c-s-420-f${t}`],[`c-n-595-f${t}`,`c-s-595-f${t}`],[`c-n-760-f${t}`,`c-s-760-f${t}`],[`c-n-210-f${t}`,`c-lift-w-f${t}`],[`c-lift-w-f${t}`,`c-stairs-w-f${t}`],[`c-stairs-w-f${t}`,`c-s-210-f${t}`],[`c-n-790-f${t}`,`c-e-mid-f${t}`],[`c-e-mid-f${t}`,`c-s-790-f${t}`],[`c-stairs-sw-f${t}`,`c-stairs-sw-land-f${t}`],[`c-stairs-se-f${t}`,`c-stairs-se-land-f${t}`]]}}var o={};i.forEach(e=>{e.rooms.forEach(e=>{o[e.id]=e})});var s=class{constructor(){this.heap=[]}push(e,t){this.heap.push({item:e,priority:t}),this._bubbleUp(this.heap.length-1)}pop(){if(this.heap.length===0)return null;let e=this.heap[0],t=this.heap.pop();return this.heap.length>0&&(this.heap[0]=t,this._sinkDown(0)),e.item}isEmpty(){return this.heap.length===0}_bubbleUp(e){for(;e>0;){let t=Math.floor((e-1)/2);if(this.heap[e].priority<this.heap[t].priority)[this.heap[e],this.heap[t]]=[this.heap[t],this.heap[e]],e=t;else break}}_sinkDown(e){let t=this.heap.length;for(;;){let n=e*2+1,r=e*2+2,i=e;if(n<t&&this.heap[n].priority<this.heap[i].priority&&(i=n),r<t&&this.heap[r].priority<this.heap[i].priority&&(i=r),i!==e)[this.heap[e],this.heap[i]]=[this.heap[i],this.heap[e]],e=i;else break}}};function c(t={accessibleOnly:!1,elevatorWaitPenalty:15,stairWeightMultiplier:1.3}){let r=new Map,o=new Map;function s(e){r.set(e.id,e),o.has(e.id)||o.set(e.id,[])}function c(e,t,n,r={}){o.has(e)||o.set(e,[]),o.has(t)||o.set(t,[]),o.get(e).push({target:t,cost:n,meta:r}),o.get(t).push({target:e,cost:n,meta:r})}return i.forEach(t=>{let{nodes:n,edges:i}=a(t.level);n.forEach(e=>s(e)),i.forEach(([n,i])=>{let a=r.get(n),o=r.get(i);if(a&&o){let r=(a.x-o.x)*e.scaleMetersPerPx,s=(a.y-o.y)*e.scaleMetersPerPx;c(n,i,Math.sqrt(r*r+s*s),{type:`corridor`,floor:t.level})}}),t.rooms.forEach(t=>{let r=`room-${t.id}-center`,i={id:r,x:t.x+t.width/2,y:t.y+t.height/2,floor:t.floor,roomId:t.id,roomNumber:t.number,label:t.name,isRoom:!0};s(i);let a=`door-${t.id}`,o={id:a,x:t.door.x,y:t.door.y,floor:t.floor,roomId:t.id,isDoor:!0,label:`Door to ${t.name}`};s(o);let l=(i.x-o.x)*e.scaleMetersPerPx,u=(i.y-o.y)*e.scaleMetersPerPx;c(r,a,Math.sqrt(l*l+u*u),{type:`room-door`,floor:t.floor});let d=null,f=1/0;n.forEach(t=>{let n=(o.x-t.x)*e.scaleMetersPerPx,r=(o.y-t.y)*e.scaleMetersPerPx,i=Math.sqrt(n*n+r*r);i<f&&(f=i,d=t)}),d&&c(a,d.id,Math.max(f,1),{type:`door-corridor`,floor:t.floor}),t.additionalDoors&&t.additionalDoors.forEach((a,o)=>{let l=`door-${t.id}-alt-${o}`,u={id:l,x:a.x,y:a.y,floor:t.floor,roomId:t.id,isDoor:!0,label:`Alternate Entrance ${o+1} (${t.name})`};s(u);let d=(i.x-u.x)*e.scaleMetersPerPx,f=(i.y-u.y)*e.scaleMetersPerPx;c(r,l,Math.sqrt(d*d+f*f),{type:`room-door`,floor:t.floor});let p=null,m=1/0;n.forEach(t=>{let n=(u.x-t.x)*e.scaleMetersPerPx,r=(u.y-t.y)*e.scaleMetersPerPx,i=Math.sqrt(n*n+r*r);i<m&&(m=i,p=t)}),p&&c(l,p.id,Math.max(m,1),{type:`door-corridor`,floor:t.floor})})})}),n.forEach(n=>{if(t.accessibleOnly&&n.type===`stairs`)return;let a=n.type===`stairs`,o=e.floorHeightMeters,s=n.floors||i.map(e=>e.level);for(let e=0;e<s.length;e++)for(let i=e+1;i<s.length;i++){let l=s[e],u=s[i],d=n.nodePrefix?`${n.nodePrefix}-f${l}`:null,f=n.nodePrefix?`${n.nodePrefix}-f${u}`:null;if(d&&f&&r.has(d)&&r.has(f)){let e=Math.abs(u-l);a?e===1&&c(d,f,o*(t.stairWeightMultiplier||1.3)+4,{type:`vertical-stairs`,connectorId:n.id,connectorName:n.name,fromFloor:l,toFloor:u}):c(d,f,(t.elevatorWaitPenalty||15)+o*.8*e,{type:`vertical-elevator`,connectorId:n.id,connectorName:n.name,fromFloor:l,toFloor:u})}}}),{nodes:r,adjacency:o}}function l(t,n){if(!t||!n)return 0;let r=(t.x-n.x)*e.scaleMetersPerPx,i=(t.y-n.y)*e.scaleMetersPerPx,a=(t.floor-n.floor)*e.floorHeightMeters*2;return Math.sqrt(r*r+i*i+a*a)}function u(e,t,n=`astar`,r={}){let i=performance.now(),{nodes:a,adjacency:o}=c(r),u=`room-${e}-center`,p=`room-${t}-center`;if(!a.has(u)||!a.has(p))return{success:!1,error:`Start or destination room not found in building spatial graph`};let m=a.get(u),h=a.get(p),g=new Map,_=new Map,v=new Map,y=[],b=new Set;a.forEach((e,t)=>{g.set(t,1/0)}),g.set(u,0);let x=new s,S=n===`astar`?l(m,h):0;x.push(u,S);let C=!1;for(;!x.isEmpty();){let e=x.pop();if(b.has(e))continue;if(b.add(e),y.push(e),e===p){C=!0;break}let t=g.get(e),r=o.get(e)||[];for(let i of r){let r=i.target;if(b.has(r))continue;let o=t+i.cost;if(o<g.get(r)){g.set(r,o),_.set(r,e),v.set(r,i.meta);let t=a.get(r),s=o+(n===`astar`?l(t,h):0);x.push(r,s)}}}let w=performance.now()-i;if(!C)return{success:!1,error:`No navigable route exists between selected locations with current constraints.`};let T=[],E=p;for(;E;)T.unshift(E),E=_.get(E);let D=T.map(e=>a.get(e)),O=g.get(p),k=Math.round(O/1.35),A=d(D,v),j=f(D,v);return{success:!0,algorithm:n,totalDistanceMeters:Math.round(O*10)/10,estimatedTimeSec:k,nodesEvaluated:y.length,totalGraphNodes:a.size,executionTimeMs:Math.round(w*100)/100,pathNodeIds:T,pathNodes:D,floorSegments:A,instructions:j,visitedOrder:y}}function d(e){let t=[];if(e.length===0)return t;let n=e[0].floor,r={floor:n,nodes:[e[0]],entryConnector:null,exitConnector:null};for(let i=1;i<e.length;i++){let a=e[i-1],o=e[i];o.floor===n?r.nodes.push(o):(r.exitConnector={fromFloor:n,toFloor:o.floor,x:a.x,y:a.y},t.push(r),n=o.floor,r={floor:n,nodes:[o],entryConnector:{fromFloor:a.floor,toFloor:n,x:o.x,y:o.y},exitConnector:null})}return r.nodes.length>0&&t.push(r),t}function f(t,n){let r=[];if(t.length<2)return r;let i=t[0];t[t.length-1],r.push({index:1,type:`depart`,floor:i.floor,icon:`pin-start`,title:`Start at ${i.label}`,description:`Exit Room ${i.roomNumber||``} onto Floor ${i.floor} corridor`,distanceMeters:0,node:i});let a=2,o=0,s=null;for(let i=1;i<t.length;i++){let c=t[i-1],l=t[i],u=n.get(l.id)||{},d=(l.x-c.x)*e.scaleMetersPerPx,f=(l.y-c.y)*e.scaleMetersPerPx,p=Math.sqrt(d*d+f*f);if(l.floor!==c.floor){let t=l.floor>c.floor,n=u.type===`vertical-stairs`||c.id.includes(`c-n-220`)||c.id.includes(`c-s-780`),i=u.connectorName||(n?`Stairwell`:`Elevator Core`);r.push({index:a++,type:`floor-transfer`,floor:c.floor,targetFloor:l.floor,icon:n?t?`stairs-up`:`stairs-down`:t?`elevator-up`:`elevator-down`,title:`${n?`Take`:`Use`} ${i} to Level ${l.floor}`,description:`${t?`Ascend`:`Descend`} from Floor ${c.floor} to Floor ${l.floor} via ${i}`,distanceMeters:Math.round(e.floorHeightMeters*Math.abs(l.floor-c.floor)),node:c,nextNode:l}),s=null,o=0;continue}if(o+=p,i===t.length-1){r.push({index:a++,type:`arrive`,floor:l.floor,icon:`pin-end`,title:`Arrive at ${l.label}`,description:`Your destination ${l.roomNumber?`(Room ${l.roomNumber})`:``} is directly ahead`,distanceMeters:Math.round(o),node:l});break}let m={dx:d,dy:f};if(s&&(d!==0||f!==0)){let e=Math.atan2(s.dy,s.dx),t=(Math.atan2(m.dy,m.dx)-e)*(180/Math.PI);for(;t>180;)t-=360;for(;t<-180;)t+=360;if(Math.abs(t)>=35&&o>=6){let e=`straight`,n=`Continue along corridor`,i=`arrow-up`;t>55?(e=`turn-right`,n=`Turn right`,i=`turn-right`):t<-55?(e=`turn-left`,n=`Turn left`,i=`turn-left`):t>30?(e=`slight-right`,n=`Bear slight right`,i=`slight-right`):t<-30&&(e=`slight-left`,n=`Bear slight left`,i=`slight-left`),r.push({index:a++,type:e,floor:l.floor,icon:i,title:`${n} into hallway`,description:`Walk ${Math.round(o)} meters and ${n.toLowerCase()} at junction`,distanceMeters:Math.round(o),node:l}),o=0}}(d!==0||f!==0)&&(s=m)}return r}var p=class{constructor(e,t={}){this.container=e,this.currentFloor=t.initialFloor||1,this.onRoomSelect=t.onRoomSelect||(()=>{}),this.onRoomHover=t.onRoomHover||(()=>{}),this.scale=1,this.panX=0,this.panY=0,this.isDragging=!1,this.dragStartX=0,this.dragStartY=0,this.activeRoute=null,this.activeStepIndex=null,this.startRoomId=null,this.endRoomId=null,this.walkerState=null,this.init()}init(){this.container.innerHTML=`
      <div class="map-viewport" id="map-viewport">
        <svg id="building-svg" viewBox="0 0 1000 620" preserveAspectRatio="xMidYMid meet">
          <defs>
            <!-- Architectural Hatching Pattern (Light warm neutral) -->
            <pattern id="arch-hatch" width="10" height="10" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="10" stroke="#E5DFD5" stroke-width="1.2" />
            </pattern>
            <!-- Light Grid Pattern -->
            <pattern id="blueprint-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#ECE7DE" stroke-width="0.8" />
              <path d="M 200 0 L 0 0 0 200" fill="none" stroke="#E2DDD2" stroke-width="1.4" />
            </pattern>
            <!-- Balcony Open Sky Void Hatching -->
            <pattern id="balcony-hatch" width="10" height="10" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="10" stroke="#CBD5E1" stroke-width="1.5" />
            </pattern>
            <!-- Marker Arrows for Route -->
            <marker id="route-arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 1 1 L 9 5 L 1 9 z" fill="#D97706" />
            </marker>
          </defs>
          <g id="map-transform-group">
            <!-- Background & Cad Grid -->
            <rect x="0" y="0" width="1000" height="620" fill="url(#blueprint-grid)" class="map-bg-grid" />
            
            <!-- Outer Building Walls -->
            <g id="layer-building-shell"></g>
            
            <!-- Balcony Open Lightwells Layer -->
            <g id="layer-balconies"></g>

            <!-- Corridor Network Lines -->
            <g id="layer-corridors"></g>

            <!-- Rooms Layer -->
            <g id="layer-rooms"></g>

            <!-- Doors & Openings Layer -->
            <g id="layer-doors"></g>

            <!-- Vertical Connectors Layer (Stairs & Elevators) -->
            <g id="layer-connectors"></g>

            <!-- Algorithm Exploration Trace (Optional debugging) -->
            <g id="layer-exploration"></g>

            <!-- Active Navigation Route Layer -->
            <g id="layer-route"></g>

            <!-- Start / Destination Pins & Transfer Markers -->
            <g id="layer-markers"></g>

            <!-- Walker Animation Avatar -->
            <g id="layer-walker"></g>
          </g>
        </svg>

        <!-- Subtle Architectural Scale Indicator (No buttons) -->
        <div class="map-hud-controls">
          <div class="hud-scale-indicator">
            <span class="scale-bar"></span>
            <span class="scale-label">15 m</span>
          </div>
        </div>

        <!-- Room Tooltip Hover Card -->
        <div id="room-tooltip" class="room-tooltip hidden"></div>

        <!-- Room Action Popover (Anchored on Click) -->
        <div id="room-action-popover" class="room-action-popover hidden"></div>
      </div>
    `,this.svg=this.container.querySelector(`#building-svg`),this.transformGroup=this.container.querySelector(`#map-transform-group`),this.viewport=this.container.querySelector(`#map-viewport`),this.tooltip=this.container.querySelector(`#room-tooltip`),this.actionPopover=this.container.querySelector(`#room-action-popover`),this.selectedRoomForAction=null,this.attachEventListeners(),this.renderFloor(this.currentFloor)}attachEventListeners(){this.viewport.addEventListener(`wheel`,e=>{e.preventDefault();let t=e.deltaY<0?1.035:.965;this.zoomAtPoint(e.clientX,e.clientY,t)},{passive:!1}),this.viewport.addEventListener(`mousedown`,e=>{e.target.closest(`button`)||e.target.closest(`.room-tooltip`)||e.target.closest(`.room-action-popover`)||(this.isDragging=!0,this.dragStartX=e.clientX-this.panX,this.dragStartY=e.clientY-this.panY,this.viewport.style.cursor=`grabbing`)}),window.addEventListener(`mousemove`,e=>{this.isDragging&&(this.panX=e.clientX-this.dragStartX,this.panY=e.clientY-this.dragStartY,this.updateTransform())}),window.addEventListener(`mouseup`,()=>{this.isDragging&&(this.isDragging=!1,this.viewport.style.cursor=`grab`)});let e=0;this.viewport.addEventListener(`touchstart`,t=>{if(t.touches.length===1){if(t.target.closest(`button`)||t.target.closest(`.room-action-popover`))return;this.isDragging=!0,this.dragStartX=t.touches[0].clientX-this.panX,this.dragStartY=t.touches[0].clientY-this.panY}else t.touches.length===2&&(e=Math.hypot(t.touches[0].clientX-t.touches[1].clientX,t.touches[0].clientY-t.touches[1].clientY))},{passive:!0}),this.viewport.addEventListener(`touchmove`,t=>{if(t.touches.length===1&&this.isDragging)this.panX=t.touches[0].clientX-this.dragStartX,this.panY=t.touches[0].clientY-this.dragStartY,this.updateTransform();else if(t.touches.length===2){let n=Math.hypot(t.touches[0].clientX-t.touches[1].clientX,t.touches[0].clientY-t.touches[1].clientY),r=n/(e||1);e=n;let i=(t.touches[0].clientX+t.touches[1].clientX)/2,a=(t.touches[0].clientY+t.touches[1].clientY)/2;this.zoomAtPoint(i,a,r)}},{passive:!0}),this.viewport.addEventListener(`touchend`,()=>{this.isDragging=!1}),this.viewport.addEventListener(`dblclick`,()=>{this.resetView()}),this.viewport.addEventListener(`click`,e=>{!e.target.closest(`.room-action-popover`)&&!e.target.closest(`.room-group`)&&this.closeRoomActionPopover()}),window.addEventListener(`keydown`,e=>{e.key===`Escape`&&(this.closeRoomActionPopover(),this.hideTooltip())})}zoomAtPoint(e,t,n){let r=this.viewport.getBoundingClientRect(),i=e-r.left,a=t-r.top,o=Math.min(Math.max(this.scale*n,.5),4),s=o/this.scale;this.panX=i-(i-this.panX)*s,this.panY=a-(a-this.panY)*s,this.scale=o,this.updateTransform()}resetView(){this.scale=1,this.panX=0,this.panY=0,this.updateTransform()}updateTransform(){this.transformGroup.setAttribute(`transform`,`translate(${this.panX}, ${this.panY}) scale(${this.scale})`)}setFloor(e){this.closeRoomActionPopover(),this.hideTooltip(),this.currentFloor=e,this.renderFloor(e),this.activeRoute&&this.renderRoute()}renderFloor(e){let r=i.find(t=>t.level===e);if(!r)return;let a=this.svg.querySelector(`#layer-building-shell`);a.innerHTML=`
      <!-- Main outer perimeter wall matching exact blueprint geometry -->
      <polygon points="210,45 790,45 900,310 790,480 580,480 570,580 430,580 420,480 220,480 60,310" 
               fill="#FAF8F5" stroke="#1C1917" stroke-width="4" stroke-linejoin="round" />
      <polygon points="213,51 787,51 893,310 787,474 577,474 567,574 433,574 423,474 223,474 67,310" 
               fill="none" stroke="#D1CAC0" stroke-width="1.5" stroke-linejoin="round" />
      
      <!-- Architectural boundary markers (Apex crosshairs) -->
      <path d="M 45 310 L 75 310 M 60 295 L 60 325" stroke="#78716C" stroke-width="1.5" />
      <path d="M 885 310 L 915 310 M 900 295 L 900 325" stroke="#78716C" stroke-width="1.5" />
      <path d="M 500 565 L 500 595 M 485 580 L 515 580" stroke="#78716C" stroke-width="1.5" />
      
      <!-- Floor Level Stamp Badge in Top Right -->
      <g transform="translate(860, 48)">
        <rect x="0" y="0" width="85" height="28" fill="#1C1917" />
        <text x="42.5" y="18" fill="#FAF8F5" font-family="'Space Mono', monospace" font-size="12" font-weight="700" text-anchor="middle" letter-spacing="1">
          ${r.shortName}
        </text>
      </g>
    `;let o=this.svg.querySelector(`#layer-balconies`),s=``;(t||[]).forEach(e=>{s+=`
        <g class="balcony-zone" transform="translate(${e.x}, ${e.y})">
          <rect x="0" y="0" width="${e.width}" height="${e.height}" 
                fill="url(#balcony-hatch)" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="3, 3" />
          <text x="${e.width/2}" y="${e.height/2-8}" 
                fill="#64748B" font-family="'Space Mono', monospace" font-size="8.5" font-weight="700" text-anchor="middle">
            BALCONY
          </text>
          <text x="${e.width/2}" y="${e.height/2+6}" 
                fill="#94A3B8" font-family="'Space Mono', monospace" font-size="7" font-weight="600" text-anchor="middle">
            OPEN AIR
          </text>
          <text x="${e.width/2}" y="${e.height/2+18}" 
                fill="#EF4444" font-family="'Space Mono', monospace" font-size="6.5" font-weight="700" text-anchor="middle">
            NO ENTRY
          </text>
        </g>
      `}),o&&(o.innerHTML=s);let c=this.svg.querySelector(`#layer-corridors`);c.innerHTML=`
      <!-- Walking corridors tinted architectural floor fill -->
      <path d="
        M 210 170 L 790 170
        M 210 360 L 790 360
        M 420 170 L 420 360
        M 595 170 L 595 360
        M 760 170 L 760 360
        M 210 170 L 130 200 L 80 310 L 210 360
        M 790 170 L 860 310 L 790 360
        M 440 360 L 440 490
        M 555 360 L 555 490
      " fill="none" stroke="#ECE7DE" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" />
      
      <!-- Corridor Centerline guide -->
      <path d="
        M 210 170 L 790 170
        M 210 360 L 790 360
        M 420 170 L 420 360
        M 595 170 L 595 360
        M 760 170 L 760 360
        M 210 170 L 130 200 L 80 310 L 210 360
        M 790 170 L 860 310 L 790 360
      " fill="none" stroke="#D1CAC0" stroke-width="1.2" stroke-dasharray="4, 4" />

      <!-- Route Pass-through Corridor Indicators -->
      <g transform="translate(420, 265)">
        <rect x="-14" y="-8" width="28" height="16" fill="#FEF3C7" stroke="#D97706" stroke-width="1" rx="2" />
        <text x="0" y="3" fill="#92400E" font-family="'Space Mono', monospace" font-size="7.5" font-weight="700" text-anchor="middle">R1</text>
      </g>
      <g transform="translate(595, 265)">
        <rect x="-14" y="-8" width="28" height="16" fill="#FEF3C7" stroke="#D97706" stroke-width="1" rx="2" />
        <text x="0" y="3" fill="#92400E" font-family="'Space Mono', monospace" font-size="7.5" font-weight="700" text-anchor="middle">R2</text>
      </g>
      <g transform="translate(760, 265)">
        <rect x="-14" y="-8" width="28" height="16" fill="#FEF3C7" stroke="#D97706" stroke-width="1" rx="2" />
        <text x="0" y="3" fill="#92400E" font-family="'Space Mono', monospace" font-size="7.5" font-weight="700" text-anchor="middle">R3</text>
      </g>
    `;let l=this.svg.querySelector(`#layer-rooms`),u=this.svg.querySelector(`#layer-doors`),d=``,f=``;r.rooms.forEach(e=>{let t=this.startRoomId===e.id,n=this.endRoomId===e.id,r=`#FFFFFF`;e.category===`Lab`?r=`#F4F7F2`:e.category===`Classroom`?r=`#FBF8F1`:e.category===`Amenity`?r=`#FEF9EC`:e.category===`Office`?r=`#F7F5F0`:e.category===`Services`?r=`#FAF5EC`:e.category===`Restroom`&&(r=`#F2EFE9`);let i=`#292524`,a=2;t?(i=`#15803D`,a=3,r=`#DCFCE7`):n&&(i=`#991B1B`,a=3,r=`#FEE2E2`),d+=`
        <g class="room-group ${t?`room-start`:``} ${n?`room-destination`:``}" 
           data-room-id="${e.id}" data-room-num="${e.number}"
           tabindex="0" role="button" aria-label="${e.name}">
          <!-- Room Footprint -->
          <rect x="${e.x}" y="${e.y}" width="${e.width}" height="${e.height}" 
                fill="${r}" stroke="${i}" stroke-width="${a}" 
                class="room-box" />

          <!-- Architectural Technical Room Code Badge (Light Sharp Corner Tag) -->
          <rect x="${e.x}" y="${e.y}" width="${Math.min(50,e.width)}" height="20" 
                fill="${t?`#BBF7D0`:n?`#FECACA`:`#EFEAE1`}" 
                stroke="${t?`#15803D`:n?`#991B1B`:`#D8D2C6`}" stroke-width="1" />
          <text x="${e.x+6}" y="${e.y+14}" 
                fill="${t?`#14532D`:n?`#7F1D1D`:`#292524`}" 
                font-family="'Space Mono', monospace" font-size="11" font-weight="700">
            ${e.number}
          </text>

          <!-- Room Title & Category Text (Truncated if room is narrow) -->
          <text x="${e.x+(e.width<80?e.width/2:10)}" 
                y="${e.y+(e.width<80?55:38)}" 
                fill="#1C1917" font-family="'Plus Jakarta Sans', -apple-system, sans-serif" 
                font-size="${e.width<80?10:11.5}" font-weight="700"
                text-anchor="${e.width<80?`middle`:`start`}">
            ${this.formatRoomLabel(e.name,e.width)}
          </text>

          <text x="${e.x+(e.width<80?e.width/2:10)}" 
                y="${e.y+(e.width<80?70:54)}" 
                fill="#78716C" font-family="'Space Mono', monospace" 
                font-size="9.5" font-weight="500"
                text-anchor="${e.width<80?`middle`:`start`}">
            ${e.category.toUpperCase()} • ${e.capacity}P
          </text>
        </g>
      `,e.door&&(f+=this.renderDoorOpening(e.door.x,e.door.y,e)),e.additionalDoors&&e.additionalDoors.forEach(t=>{f+=this.renderDoorOpening(t.x,t.y,e)})}),l.innerHTML=d,u.innerHTML=f;let p=this.svg.querySelector(`#layer-connectors`),m=``;n.forEach(e=>{let t=e.type===`stairs`,n=e.x-22,r=e.y-22;m+=`
        <g class="vertical-connector-group" data-connector-id="${e.id}" transform="translate(${n}, ${r})">
          <!-- Sharp Technical Housing -->
          <rect x="0" y="0" width="44" height="44" fill="#FFFFFF" stroke="#1C1917" stroke-width="2" />
          <rect x="2" y="2" width="40" height="40" fill="${t?`#FEF3C7`:`#F3F4F6`}" stroke="#D1CAC0" stroke-width="1" />
          
          ${t?`
            <!-- Sharp Architectural Stair Step Tread Graphics -->
            <path d="M 6 36 L 14 36 L 14 28 L 22 28 L 22 20 L 30 20 L 30 12 L 38 12" fill="none" stroke="#B45309" stroke-width="2.5" />
            <text x="22" y="40" fill="#92400E" font-family="'Space Mono', monospace" font-size="8" font-weight="700" text-anchor="middle">STAIRS</text>
          `:`
            <!-- Sharp Architectural Elevator Graphic -->
            <rect x="10" y="8" width="24" height="26" fill="none" stroke="#374151" stroke-width="2" />
            <path d="M 22 12 L 18 16 M 22 12 L 26 16 M 22 12 L 22 20" stroke="#B45309" stroke-width="1.8" />
            <path d="M 22 28 L 18 24 M 22 28 L 26 24 M 22 28 L 22 20" stroke="#B45309" stroke-width="1.8" />
            <text x="22" y="40" fill="#1F2937" font-family="'Space Mono', monospace" font-size="8" font-weight="700" text-anchor="middle">ELEV</text>
          `}
          <!-- Connector Code Badge -->
          <rect x="-6" y="-6" width="22" height="13" fill="#1C1917" />
          <text x="5" y="4" fill="#FFFFFF" font-family="'Space Mono', monospace" font-size="8" font-weight="700" text-anchor="middle">${e.code}</text>
        </g>
      `}),p.innerHTML=m,this.attachRoomInteractions()}renderDoorOpening(e,t,n){return`
      <g class="door-marker" transform="translate(${e}, ${t})">
        <circle cx="0" cy="0" r="4" fill="#D97706" stroke="#1C1917" stroke-width="1.5" />
        <rect x="-6" y="-2" width="12" height="4" fill="#1C1917" />
      </g>
    `}formatRoomLabel(e,t){return t<80?e.split(` `)[0]:e.length>24?e.substring(0,22)+`…`:e}attachRoomInteractions(){this.svg.querySelectorAll(`.room-group`).forEach(e=>{let t=e.dataset.roomId,n=i.find(e=>e.level===this.currentFloor)?.rooms.find(e=>e.id===t);e.addEventListener(`mouseenter`,e=>{n&&this.selectedRoomForAction?.id!==n.id&&(this.showTooltip(e,n),this.onRoomHover(n))}),e.addEventListener(`mousemove`,e=>{this.selectedRoomForAction?.id!==n.id&&this.positionTooltip(e)}),e.addEventListener(`mouseleave`,()=>{this.hideTooltip()}),e.addEventListener(`click`,e=>{e.stopPropagation(),n&&(this.hideTooltip(),this.openRoomActionPopover(n,e.clientX,e.clientY))})})}openRoomActionPopover(e,t,n){this.selectedRoomForAction=e;let r=this.startRoomId===e.id,i=this.endRoomId===e.id;this.actionPopover.innerHTML=`
      <div class="popover-card">
        <div class="popover-header">
          <div class="popover-header-title">
            <span class="popover-code">[ROOM ${e.number}]</span>
            <span class="popover-floor">FL.0${e.floor}</span>
          </div>
          <button type="button" class="popover-close-btn" id="btn-close-popover" title="Close" aria-label="Close">✕</button>
        </div>

        <div class="popover-body">
          <div class="popover-room-title">${e.name}</div>
          <div class="popover-room-cat">${e.category.toUpperCase()} • CAPACITY ${e.capacity}</div>
        </div>

        <div class="popover-actions-container">
          <button type="button" class="btn-point-start ${r?`is-active-point`:``}" data-action="start">
            <span class="point-dot"></span>
            <span>SET AS START POINT</span>
          </button>

          <button type="button" class="btn-point-end ${i?`is-active-point`:``}" data-action="end">
            <span class="point-dot"></span>
            <span>SET AS END POINT</span>
          </button>

          ${r||i?`
            <button type="button" class="btn-point-clear" data-action="clear">
              <span>✕ CLEAR POINT</span>
            </button>
          `:``}
        </div>
      </div>
    `,this.actionPopover.classList.remove(`hidden`),this.positionPopover(t,n),this.actionPopover.querySelector(`#btn-close-popover`)?.addEventListener(`click`,e=>{e.stopPropagation(),this.closeRoomActionPopover()}),this.actionPopover.querySelectorAll(`button[data-action]`).forEach(t=>{t.addEventListener(`click`,n=>{n.stopPropagation();let r=t.dataset.action;this.closeRoomActionPopover(),this.onRoomSelect(e,r)})})}closeRoomActionPopover(){this.actionPopover&&(this.actionPopover.classList.add(`hidden`),this.actionPopover.innerHTML=``),this.selectedRoomForAction=null}positionPopover(e,t){let n=this.viewport.getBoundingClientRect(),r=e-n.left+12,i=t-n.top+12;r+320>n.width-12&&(r=e-n.left-320-12),i+250>n.height-12&&(i=t-n.top-250-12),r=Math.max(12,Math.min(r,n.width-320-12)),i=Math.max(12,Math.min(i,n.height-250-12)),this.actionPopover.style.left=`${r}px`,this.actionPopover.style.top=`${i}px`}showTooltip(e,t){let n=this.startRoomId===t.id,r=this.endRoomId===t.id,i=``;n?i=`<span class="tooltip-badge-pill start">● START POINT</span>`:r&&(i=`<span class="tooltip-badge-pill end">● DESTINATION</span>`),this.tooltip.innerHTML=`
      <div class="tooltip-header">
        <span class="tooltip-code">${t.number}</span>
        <span class="tooltip-category">${t.category}</span>
        ${i}
      </div>
      <div class="tooltip-title">${t.name}</div>
      <div class="tooltip-hint">👆 Click room to select Start or End Point</div>
    `,this.tooltip.classList.remove(`hidden`),this.positionTooltip(e)}positionTooltip(e){let t=this.viewport.getBoundingClientRect(),n=e.clientX-t.left+15,r=e.clientY-t.top+15;n+250>t.width&&(n-=260),r+120>t.height&&(r-=130),this.tooltip.style.left=`${Math.max(10,n)}px`,this.tooltip.style.top=`${Math.max(10,r)}px`}hideTooltip(){this.tooltip.classList.add(`hidden`)}setRoute(e,t,n){this.activeRoute=e,this.startRoomId=t,this.endRoomId=n,this.renderFloor(this.currentFloor),this.renderRoute()}clearRoute(){this.closeRoomActionPopover(),this.hideTooltip(),this.activeRoute=null,this.startRoomId=null,this.endRoomId=null,this.activeStepIndex=null,this.walkerState=null;let e=this.svg.querySelector(`#layer-route`),t=this.svg.querySelector(`#layer-markers`),n=this.svg.querySelector(`#layer-walker`);e&&(e.innerHTML=``),t&&(t.innerHTML=``),n&&(n.innerHTML=``),this.renderFloor(this.currentFloor)}renderRoute(){let e=this.svg.querySelector(`#layer-route`),t=this.svg.querySelector(`#layer-markers`),n=this.svg.querySelector(`#layer-walker`);if(e.innerHTML=``,t.innerHTML=``,n.innerHTML=``,!this.activeRoute||!this.activeRoute.success)return;let r=this.activeRoute.floorSegments.filter(e=>e.floor===this.currentFloor);if(r.length===0){t.innerHTML=`
        <g transform="translate(500, 310)">
          <rect x="-180" y="-30" width="360" height="60" fill="#FFFFFF" stroke="#D97706" stroke-width="2" />
          <text x="0" y="-5" fill="#1C1917" font-family="'Plus Jakarta Sans', sans-serif" font-size="14" font-weight="700" text-anchor="middle">
            Route Passes Through Other Floors
          </text>
          <text x="0" y="18" fill="#78716C" font-family="'Space Mono', monospace" font-size="11" text-anchor="middle">
            Switch floor tab or follow steps to view segment
          </text>
        </g>
      `;return}let i=``,a=``;r.forEach(e=>{let t=e.nodes;if(t.length<1)return;let n=`M ${t.map(e=>`${e.x},${e.y}`).join(` L `)}`;if(i+=`
        <!-- Route Glow -->
        <path d="${n}" fill="none" stroke="#FBBF24" stroke-width="9" stroke-linecap="square" opacity="0.45" />
        
        <!-- Main Route Animated Dash Line (Amber / Golden - strictly NO blue/purple) -->
        <path d="${n}" fill="none" stroke="#D97706" stroke-width="4.5" stroke-linecap="square" 
              class="animated-route-line" marker-end="url(#route-arrow)" />
      `,t.forEach((e,n)=>{n>0&&n<t.length-1&&(i+=`
            <rect x="${e.x-3.5}" y="${e.y-3.5}" width="7" height="7" fill="#FAF5EE" stroke="#D97706" stroke-width="2" />
          `)}),e.entryConnector){let t=e.entryConnector.fromFloor,n=e.entryConnector.x,r=e.entryConnector.y;a+=`
          <g transform="translate(${n}, ${r-35})" class="transfer-callout">
            <rect x="-85" y="-14" width="170" height="28" fill="#1C1917" stroke="#D97706" stroke-width="1.5" />
            <text x="0" y="4" fill="#FAF8F5" font-family="'Space Mono', monospace" font-size="10" font-weight="700" text-anchor="middle">
              ▲ ENTER FROM FL.0${t}
            </text>
            <polygon points="0,14 -6,22 6,22" fill="#1C1917" />
          </g>
        `}if(e.exitConnector){let t=e.exitConnector.toFloor,n=e.exitConnector.x,r=e.exitConnector.y;a+=`
          <g transform="translate(${n}, ${r-35})" class="transfer-callout pulse-transfer">
            <rect x="-85" y="-14" width="170" height="28" fill="#D97706" stroke="#1C1917" stroke-width="2" />
            <text x="0" y="4" fill="#FFFFFF" font-family="'Space Mono', monospace" font-size="10" font-weight="700" text-anchor="middle">
              ➔ TRANSFER TO FL.0${t}
            </text>
            <polygon points="0,14 -6,22 6,22" fill="#D97706" />
          </g>
        `}}),e.innerHTML=i;let o=this.activeRoute.pathNodes[0];o&&o.floor===this.currentFloor&&(a+=`
        <!-- Start Sharp Pin Beacon (Light Shade Green) -->
        <g transform="translate(${o.x}, ${o.y})" class="map-pin pin-start">
          <!-- Pulse square -->
          <rect x="-18" y="-18" width="36" height="36" fill="none" stroke="#22C55E" stroke-width="1.8" class="pulse-ring" />
          <!-- Main sharp square badge -->
          <rect x="-12" y="-12" width="24" height="24" fill="#DCFCE7" stroke="#15803D" stroke-width="1.8" />
          <text x="0" y="4" fill="#15803D" font-family="'Space Mono', monospace" font-size="11" font-weight="700" text-anchor="middle">A</text>
          
          <!-- Label card -->
          <g transform="translate(0, -28)">
            <rect x="-40" y="-12" width="80" height="20" fill="#DCFCE7" stroke="#86EFAC" stroke-width="1" />
            <text x="0" y="2" fill="#15803D" font-family="'Space Mono', monospace" font-size="9" font-weight="700" text-anchor="middle">START</text>
          </g>
        </g>
      `);let s=this.activeRoute.pathNodes[this.activeRoute.pathNodes.length-1];s&&s.floor===this.currentFloor&&(a+=`
        <!-- Destination Sharp Pin Beacon (Light Shade Red) -->
        <g transform="translate(${s.x}, ${s.y})" class="map-pin pin-end">
          <!-- Pulse square -->
          <rect x="-18" y="-18" width="36" height="36" fill="none" stroke="#EF4444" stroke-width="1.8" class="pulse-ring" />
          <!-- Main sharp square badge -->
          <rect x="-12" y="-12" width="24" height="24" fill="#FEE2E2" stroke="#991B1B" stroke-width="1.8" />
          <text x="0" y="4" fill="#7F1D1D" font-family="'Space Mono', monospace" font-size="11" font-weight="700" text-anchor="middle">B</text>
          
          <!-- Label card -->
          <g transform="translate(0, -28)">
            <rect x="-44" y="-12" width="88" height="20" fill="#FEE2E2" stroke="#FCA5A5" stroke-width="1" />
            <text x="0" y="2" fill="#7F1D1D" font-family="'Space Mono', monospace" font-size="9" font-weight="700" text-anchor="middle">END POINT</text>
          </g>
        </g>
      `),t.innerHTML=a}focusNode(e){if(!e)return;e.floor!==this.currentFloor&&this.setFloor(e.floor);let t=this.viewport.getBoundingClientRect(),n=1.6;this.scale=n,this.panX=t.width/2-e.x*n,this.panY=t.height/2-e.y*n,this.updateTransform();let r=this.svg.querySelector(`#layer-markers`),i=`temp-step-reticle`,a=r.querySelector(`#${i}`);a&&a.remove();let o=document.createElementNS(`http://www.w3.org/2000/svg`,`g`);o.setAttribute(`id`,i),o.setAttribute(`transform`,`translate(${e.x}, ${e.y})`),o.innerHTML=`
      <rect x="-24" y="-24" width="48" height="48" fill="none" stroke="#D97706" stroke-width="2" stroke-dasharray="6,4" class="spin-slow" />
      <circle cx="0" cy="0" r="5" fill="#D97706" />
    `,r.appendChild(o),setTimeout(()=>{o&&o.parentNode&&o.remove()},4500)}centerOnRoute(){if(!this.activeRoute||!this.activeRoute.success){this.resetView();return}let e=this.activeRoute.floorSegments.filter(e=>e.floor===this.currentFloor);if(e.length===0){this.setFloor(this.activeRoute.pathNodes[0].floor),this.centerOnRoute();return}let t=1/0,n=-1/0,r=1/0,i=-1/0;e.forEach(e=>{e.nodes.forEach(e=>{e.x<t&&(t=e.x),e.x>n&&(n=e.x),e.y<r&&(r=e.y),e.y>i&&(i=e.y)})}),t=Math.max(0,t-120),n=Math.min(1e3,n+120),r=Math.max(0,r-120),i=Math.min(620,i+120);let a=n-t,o=i-r,s=this.viewport.getBoundingClientRect(),c=s.width/a,l=s.height/o,u=Math.min(Math.max(Math.min(c,l),.7),2.5),d=(t+n)/2,f=(r+i)/2;this.scale=u,this.panX=s.width/2-d*u,this.panY=s.height/2-f*u,this.updateTransform()}updateWalkerPosition(e,t,n,r=0){let i=this.svg.querySelector(`#layer-walker`);if(i){if(n!==this.currentFloor){i.innerHTML=``;return}i.innerHTML=`
      <g transform="translate(${e}, ${t}) rotate(${r})" class="walker-avatar">
        <!-- Sharp Field of View radar beam (Warm Amber) -->
        <polygon points="0,0 -30,-60 30,-60" fill="#F59E0B" opacity="0.3" />
        
        <!-- Outer sharp pulse -->
        <rect x="-16" y="-16" width="32" height="32" fill="none" stroke="#D97706" stroke-width="2" class="pulse-ring" />
        
        <!-- Walker Core Square Body -->
        <rect x="-10" y="-10" width="20" height="20" fill="#1C1917" stroke="#FFFFFF" stroke-width="2.5" />
        
        <!-- Sharp Forward Direction Wedge -->
        <polygon points="0,-16 -6,-9 6,-9" fill="#D97706" />
      </g>
    `}}},m=class{constructor(e,t={}){this.container=e,this.onFloorSelect=t.onFloorSelect||(()=>{}),this.activeRoute=null,this.selectedFloor=t.initialFloor||1,this.init()}init(){this.container.innerHTML=`
      <div class="iso-viewport" id="iso-viewport">
        <svg id="iso-svg" viewBox="-150 -100 1300 1150" preserveAspectRatio="xMidYMid meet">
          <defs>
            <!-- Isometric Floor Gradient (Warm Alabaster) -->
            <linearGradient id="iso-slab-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#FFFFFF" />
              <stop offset="100%" stop-color="#F2EDE4" />
            </linearGradient>
            <!-- Vertical Shaft Glow -->
            <linearGradient id="shaft-glow" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#D97706" stop-opacity="0.8" />
              <stop offset="100%" stop-color="#B45309" stop-opacity="0.3" />
            </linearGradient>
          </defs>

          <!-- Vertical Connector Shafts (Stairwells & Elevators rising through all floors) -->
          <g id="iso-vertical-shafts"></g>

          <!-- Stacked Floor Plates (Rendered from Floor 1 up to Floor 4) -->
          <g id="iso-floors-stack"></g>

          <!-- 3D Navigation Path connecting across floors -->
          <g id="iso-route-layer"></g>
        </svg>

        <div class="iso-overlay-hint">
          <span class="iso-hint-badge">3D MULTI-FLOOR ISOMETRIC PERSPECTIVE</span>
          <span class="iso-hint-sub">Click any floor plate to inspect floor blueprint</span>
        </div>
      </div>
    `,this.svg=this.container.querySelector(`#iso-svg`),this.render()}projectIso(e,t,n){let r=e-500,a=t-310,o=i.findIndex(e=>e.level===n),s=o>=0?o:0;return{x:500+(r-a)*.866*.72,y:660+(r+a)*.5*.45-s*260}}setRoute(e){this.activeRoute=e,this.render()}clearRoute(){this.activeRoute=null,this.render()}setFloor(e){this.selectedFloor=e,this.render()}render(){this.renderVerticalShafts(),this.renderFloorPlates(),this.render3DRoute()}renderVerticalShafts(){let e=this.svg.querySelector(`#iso-vertical-shafts`),t=``,r=i[0]?.level||4,a=i[i.length-1]?.level||5;n.forEach(e=>{let n=this.projectIso(e.x,e.y,r),i=this.projectIso(e.x,e.y,a),o=e.type===`stairs`?`#D97706`:`#78716C`;t+=`
        <g class="iso-shaft" data-connector-id="${e.id}">
          <line x1="${n.x}" y1="${n.y}" x2="${i.x}" y2="${i.y}" 
                stroke="${o}" stroke-width="2" stroke-dasharray="4,4" opacity="0.6" />
          
          <!-- Column cap top & bottom -->
          <circle cx="${n.x}" cy="${n.y}" r="5" fill="#1C1917" />
          <circle cx="${i.x}" cy="${i.y}" r="5" fill="#1C1917" />
          
          <!-- Label at top -->
          <text x="${i.x}" y="${i.y-12}" fill="#1C1917" 
                font-family="'Space Mono', monospace" font-size="9" font-weight="700" text-anchor="middle">
            ${e.code} SHAFT
          </text>
        </g>
      `}),e.innerHTML=t}renderFloorPlates(){let e=this.svg.querySelector(`#iso-floors-stack`),t=``,n=[[210,45],[790,45],[900,310],[790,480],[580,480],[570,580],[430,580],[420,480],[220,480],[60,310]];i.forEach(e=>{let r=this.selectedFloor===e.level,i=this.activeRoute?.floorSegments?.some(t=>t.floor===e.level),a=n.map(([t,n])=>this.projectIso(t,n,e.level)).map(e=>`${e.x},${e.y}`).join(` `),o=this.projectIso(60,310,e.level);this.projectIso(430,580,e.level);let s=r?`#D97706`:i?`#B45309`:`#1C1917`,c=r?3:1.5;t+=`
        <g class="iso-floor-plate ${r?`iso-floor-active`:``}" 
           data-floor="${e.level}" tabindex="0" role="button">
          
          <!-- Main Top Slab Surface -->
          <polygon points="${a}" 
                   fill="${r?`#FAF5EE`:`url(#iso-slab-grad)`}" 
                   stroke="${s}" stroke-width="${c}" />

          <!-- Floor Level Sharp Badge in 3D space -->
          <g transform="translate(${o.x-70}, ${o.y-10})">
            <rect x="0" y="0" width="75" height="26" fill="${r?`#D97706`:`#1C1917`}" />
            <text x="37.5" y="17" fill="#FAF8F5" font-family="'Space Mono', monospace" font-size="11" font-weight="700" text-anchor="middle">
              ${e.shortName}
            </text>
          </g>

          <!-- Subtitle / Room count badge -->
          <g transform="translate(${o.x+15}, ${o.y+12})">
            <rect x="0" y="0" width="220" height="20" fill="#FFFFFF" stroke="#E2DDD5" stroke-width="1" />
            <text x="8" y="14" fill="#44403C" font-family="'Plus Jakarta Sans', sans-serif" font-size="9.5" font-weight="600">
              ${e.subtitle.substring(0,36)}…
            </text>
          </g>

          <!-- Render Simplified Key Rooms on Isometric Slab -->
          ${this.renderIsoRooms(e)}
        </g>
      `}),e.innerHTML=t,this.container.querySelectorAll(`.iso-floor-plate`).forEach(e=>{e.addEventListener(`click`,()=>{let t=parseInt(e.dataset.floor,10);this.selectedFloor=t,this.render(),this.onFloorSelect(t)})})}renderIsoRooms(e){let t=``;return e.rooms.forEach(n=>{let r=this.projectIso(n.x,n.y,e.level),i=this.projectIso(n.x+n.width,n.y,e.level),a=this.projectIso(n.x+n.width,n.y+n.height,e.level),o=this.projectIso(n.x,n.y+n.height,e.level);t+=`
        <polygon points="${r.x},${r.y} ${i.x},${i.y} ${a.x},${a.y} ${o.x},${o.y}" 
                 fill="#FAF8F5" fill-opacity="0.85" stroke="#78716C" stroke-width="1" />
      `}),t}render3DRoute(){let e=this.svg.querySelector(`#iso-route-layer`);if(e.innerHTML=``,!this.activeRoute||!this.activeRoute.success)return;let t=``;this.activeRoute.floorSegments.forEach(e=>{let n=e.nodes;if(n.length<2)return;let r=n.map(t=>{let n=this.projectIso(t.x,t.y,e.floor);return`${n.x},${n.y}`}).join(` L `);if(t+=`
        <!-- Route Glow -->
        <path d="M ${r}" fill="none" stroke="#FBBF24" stroke-width="7" opacity="0.5" />
        <!-- Main Route Line -->
        <path d="M ${r}" fill="none" stroke="#D97706" stroke-width="3.5" class="animated-route-line" />
      `,e.nodes[0].id===this.activeRoute.pathNodes[0].id){let n=this.projectIso(e.nodes[0].x,e.nodes[0].y,e.floor);t+=`
          <g transform="translate(${n.x}, ${n.y})">
            <rect x="-10" y="-10" width="20" height="20" fill="#DCFCE7" stroke="#15803D" stroke-width="1.8" />
            <text x="0" y="4" fill="#14532D" font-family="'Space Mono', monospace" font-size="9" font-weight="700" text-anchor="middle">A</text>
          </g>
        `}let i=this.activeRoute.pathNodes[this.activeRoute.pathNodes.length-1];if(e.nodes[e.nodes.length-1].id===i.id){let n=this.projectIso(i.x,i.y,e.floor);t+=`
          <g transform="translate(${n.x}, ${n.y})">
            <rect x="-10" y="-10" width="20" height="20" fill="#FEE2E2" stroke="#991B1B" stroke-width="1.8" />
            <text x="0" y="4" fill="#7F1D1D" font-family="'Space Mono', monospace" font-size="9" font-weight="700" text-anchor="middle">B</text>
          </g>
        `}});for(let e=0;e<this.activeRoute.floorSegments.length-1;e++){let n=this.activeRoute.floorSegments[e],r=this.activeRoute.floorSegments[e+1];if(n.exitConnector&&r.entryConnector){let e=this.projectIso(n.exitConnector.x,n.exitConnector.y,n.floor),i=this.projectIso(r.entryConnector.x,r.entryConnector.y,r.floor);t+=`
          <!-- Glowing Vertical Column -->
          <line x1="${e.x}" y1="${e.y}" x2="${i.x}" y2="${i.y}" 
                stroke="#F59E0B" stroke-width="8" opacity="0.4" />
          
          <!-- Crisp Animated Transfer Line -->
          <line x1="${e.x}" y1="${e.y}" x2="${i.x}" y2="${i.y}" 
                stroke="#D97706" stroke-width="4" stroke-dasharray="6,4" class="animated-route-line" />
          
          <!-- Transfer Callout Tag in 3D -->
          <g transform="translate(${(e.x+i.x)/2}, ${(e.y+i.y)/2})">
            <rect x="-70" y="-12" width="140" height="24" fill="#1C1917" stroke="#D97706" stroke-width="1.5" />
            <text x="0" y="4" fill="#FAF8F5" font-family="'Space Mono', monospace" font-size="9" font-weight="700" text-anchor="middle">
              ▲ FL.0${n.floor} ➔ FL.0${r.floor}
            </text>
          </g>
        `}}e.innerHTML=t}},h={startRoom:null,endRoom:null,currentFloor:4,algorithm:`astar`,accessibleOnly:!1,viewMode:`2d`,routeResult:null},g=[];i.forEach(e=>{e.rooms.forEach(e=>{g.push(e)})});var _={inputStart:document.getElementById(`input-start-room`),inputEnd:document.getElementById(`input-end-room`),dropdownStart:document.getElementById(`dropdown-start`),dropdownEnd:document.getElementById(`dropdown-end`),btnClearStart:document.getElementById(`btn-clear-start`),btnClearEnd:document.getElementById(`btn-clear-end`),btnSwap:document.getElementById(`btn-swap-locations`),btnCalcRoute:document.getElementById(`btn-calc-route`),btnResetRoute:document.getElementById(`btn-reset-route`),metricsContainer:document.getElementById(`metrics-container`),metricDist:document.getElementById(`metric-dist`),metricTime:document.getElementById(`metric-time`),metricFloors:document.getElementById(`metric-floors`),stepsList:document.getElementById(`steps-list`),stepsCountBadge:document.getElementById(`steps-count-badge`),btnRandomRoute:document.getElementById(`btn-random-route`),floorTabs:document.querySelectorAll(`.floor-tab-btn`),viewMode2d:document.getElementById(`view-mode-2d`),viewMode3d:document.getElementById(`view-mode-3d`),mapContainer:document.getElementById(`map-container`),isoContainer:document.getElementById(`iso-container`)},v=null,y=null;function b(){v=new p(_.mapContainer,{initialFloor:h.currentFloor,onRoomSelect:(e,t)=>{E(e,t)}}),y=new m(_.isoContainer,{initialFloor:h.currentFloor,onFloorSelect:e=>{D(e),O(`2d`)}}),x(),w(o[`room-445`]),T(o[`room-448`]),k()}function x(){S(_.inputStart,_.dropdownStart,e=>{w(e),h.endRoom&&k()}),S(_.inputEnd,_.dropdownEnd,e=>{T(e),h.startRoom&&k()}),_.btnClearStart?.addEventListener(`click`,()=>{w(null)}),_.btnClearEnd?.addEventListener(`click`,()=>{T(null)}),_.btnSwap?.addEventListener(`click`,()=>{let e=h.startRoom;h.startRoom=h.endRoom,h.endRoom=e,_.inputStart.value=h.startRoom?`${h.startRoom.number} - ${h.startRoom.name}`:``,_.inputEnd.value=h.endRoom?`${h.endRoom.number} - ${h.endRoom.name}`:``,h.startRoom&&h.endRoom?k():A()}),_.btnCalcRoute?.addEventListener(`click`,()=>{k()}),_.btnResetRoute?.addEventListener(`click`,()=>{w(null),T(null),A()}),_.floorTabs.forEach(e=>{e.addEventListener(`click`,()=>{D(parseInt(e.dataset.floor,10))})}),_.viewMode2d?.addEventListener(`click`,()=>O(`2d`)),_.viewMode3d?.addEventListener(`click`,()=>O(`3d`)),_.btnRandomRoute?.addEventListener(`click`,()=>{let e=Math.floor(Math.random()*g.length),t=Math.floor(Math.random()*g.length);for(;t===e;)t=Math.floor(Math.random()*g.length);w(g[e]),T(g[t]),k()})}function S(e,t,n){if(!e||!t)return;function r(e){if(e.length===0){t.innerHTML=`<div class="dropdown-item" style="color: var(--text-muted); cursor: default;">No matching rooms found</div>`,t.classList.add(`active`);return}t.innerHTML=e.slice(0,8).map(e=>`
      <div class="dropdown-item" data-room-id="${e.id}">
        <div class="dropdown-item-info">
          <span class="dropdown-item-title">${e.name}</span>
          <span class="dropdown-item-sub">Level ${e.floor} • ${e.category} • Capacity: ${e.capacity}</span>
        </div>
        <span class="dropdown-item-badge">${e.number}</span>
      </div>
    `).join(``),t.querySelectorAll(`.dropdown-item[data-room-id]`).forEach(e=>{e.addEventListener(`click`,()=>{let r=o[e.dataset.roomId];r&&(n(r),t.classList.remove(`active`))})}),t.classList.add(`active`)}e.addEventListener(`focus`,()=>{r(C(e.value.trim().toLowerCase()))}),e.addEventListener(`input`,()=>{r(C(e.value.trim().toLowerCase()))}),document.addEventListener(`click`,n=>{!e.contains(n.target)&&!t.contains(n.target)&&t.classList.remove(`active`)})}function C(e){return e?g.filter(t=>t.number.toLowerCase().includes(e)||t.name.toLowerCase().includes(e)||t.category.toLowerCase().includes(e)||t.tags&&t.tags.some(t=>t.toLowerCase().includes(e))):g}function w(e){h.startRoom=e,_.inputStart&&(_.inputStart.value=e?`${e.number} - ${e.name}`:``),v&&(v.startRoomId=e?e.id:null,e&&e.floor!==h.currentFloor?D(e.floor):v.renderFloor(h.currentFloor))}function T(e){h.endRoom=e,_.inputEnd&&(_.inputEnd.value=e?`${e.number} - ${e.name}`:``),v&&(v.endRoomId=e?e.id:null,v.renderFloor(h.currentFloor))}function E(e,t=null){if(t===`start`){w(e),h.endRoom&&k();return}if(t===`end`){T(e),h.startRoom&&k();return}if(t===`clear`){h.startRoom&&h.startRoom.id===e.id&&w(null),h.endRoom&&h.endRoom.id===e.id&&T(null),!h.startRoom||!h.endRoom?A():k();return}h.startRoom?(T(e),k()):w(e)}function D(e){h.currentFloor=e,v&&v.setFloor(e),y&&y.setFloor(e),_.floorTabs.forEach(t=>{let n=parseInt(t.dataset.floor,10);t.classList.toggle(`active`,n===e)})}function O(e){h.viewMode=e,e===`2d`?(_.mapContainer&&(_.mapContainer.style.display=`block`),_.isoContainer&&(_.isoContainer.style.display=`none`),_.viewMode2d?.classList.add(`active`),_.viewMode3d?.classList.remove(`active`)):(_.mapContainer&&(_.mapContainer.style.display=`none`),_.isoContainer&&(_.isoContainer.style.display=`block`),_.viewMode3d?.classList.add(`active`),_.viewMode2d?.classList.remove(`active`),y&&y.render())}function k(){if(!h.startRoom||!h.endRoom)return;if(h.startRoom.id===h.endRoom.id){alert(`Start and Destination locations must be different rooms.`);return}let e=u(h.startRoom.id,h.endRoom.id,h.algorithm,{accessibleOnly:h.accessibleOnly});if(!e.success){alert(e.error||`No navigable route found.`);return}h.routeResult=e,v&&v.setRoute(e,h.startRoom.id,h.endRoom.id),y&&y.setRoute(e),D(h.startRoom.floor),j(e),M(e),N(e),setTimeout(()=>{v&&v.centerOnRoute()},100)}function A(){h.routeResult=null,v&&v.clearRoute(),y&&y.clearRoute(),_.metricsContainer&&(_.metricsContainer.style.display=`none`),_.stepsCountBadge&&(_.stepsCountBadge.textContent=``),_.stepsList&&(_.stepsList.innerHTML=`
      <div class="empty-state-card">
        <div class="empty-state-icon">🧭</div>
        <div class="empty-state-title">No Route Active</div>
        <div class="empty-state-sub">
          Click any room on the blueprint to set as Start Point or End Point, or search above.
        </div>
      </div>
    `),_.floorTabs.forEach(e=>{let t=e.querySelector(`.floor-route-indicator`);t&&(t.style.display=`none`)})}function j(e){let t=new Set(e.floorSegments.map(e=>e.floor));_.floorTabs.forEach(e=>{let n=parseInt(e.dataset.floor,10),r=e.querySelector(`.floor-route-indicator`);r&&(r.style.display=t.has(n)?`inline-block`:`none`)})}function M(e){if(!_.metricsContainer)return;_.metricsContainer.style.display=`block`,_.metricDist&&(_.metricDist.textContent=`${e.totalDistanceMeters}`);let t=Math.floor(e.estimatedTimeSec/60),n=e.estimatedTimeSec%60;_.metricTime&&(_.metricTime.textContent=t>0?`${t}m ${n}s`:`${n}s`);let r=Math.max(0,e.floorSegments.length-1);_.metricFloors&&(_.metricFloors.textContent=r>0?`${r}`:`Direct`)}function N(e){let t=e.instructions;_.stepsCountBadge&&(_.stepsCountBadge.textContent=`(${t.length} steps)`);let n=``;t.forEach((e,t)=>{let r=``;e.type===`depart`?r=`start`:e.type===`arrive`?r=`destination`:e.type===`floor-transfer`&&(r=`transfer`),n+=`
      <div class="step-card ${r}" data-step-index="${t}" tabindex="0">
        <div class="step-number-box">${e.index}</div>
        <div class="step-content">
          <div class="step-header-row">
            <span class="step-title">${e.title}</span>
            <span class="step-floor-badge">FL.0${e.floor}</span>
          </div>
          <div class="step-desc">${e.description}</div>
          <div class="step-dist-meta">
            ${e.distanceMeters>0?`Walk distance: ${e.distanceMeters} m`:`Waypoint departure`}
          </div>
        </div>
      </div>
    `}),_.stepsList&&(_.stepsList.innerHTML=n,_.stepsList.querySelectorAll(`.step-card`).forEach(e=>{e.addEventListener(`click`,()=>{P(parseInt(e.dataset.stepIndex,10))})}))}function P(e){if(!h.routeResult)return;let t=h.routeResult.instructions[e];t&&(_.stepsList&&_.stepsList.querySelectorAll(`.step-card`).forEach((t,n)=>{t.classList.toggle(`active`,n===e)}),O(`2d`),D(t.floor),v&&v.focusNode(t.node))}window.addEventListener(`DOMContentLoaded`,()=>{b()});
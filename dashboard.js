// ---------------- AI VOICE ASSISTANT ----------------

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();
recognition.lang = "en-IN";

function speak(text){
  let speech = new SpeechSynthesisUtterance(text);
  speech.lang = "en-IN";
  window.speechSynthesis.speak(speech);
}

function startAssistant(){
  recognition.start();
  speak("I am listening. Ask your campus query.");
}

recognition.onresult = function(e){
  let q = e.results[0][0].transcript.toLowerCase();
  document.getElementById("aiText").innerText = "You said: " + q;
  processQuery(q);
};

function processQuery(q){
  let ans="";

  if(q.includes("library")) ans="The library is near the main gate.";
  else if(q.includes("canteen")) ans="The canteen is behind the academic block.";
  else if(q.includes("hostel")) ans="The hostel is near north gate.";
  else ans="Sorry, I don't know that yet.";

  speak(ans);
}

// ---------------- SOS SYSTEM ----------------

function sendSOS(){
  let who=document.getElementById("sosTo").value;
  let num=document.getElementById("mobile").value;
  document.getElementById("sosMsg").innerText =
  "🚨 SOS sent to "+who+" at "+num;
  speak("Emergency alert sent to "+who);
}

// ---------------- CAMPUS MAP ----------------

let nodes={
  "Main Gate":[0,0,0],
  "Library":[3,2,1],
  "Canteen":[-3,2,1],
  "Hostel":[0,5,2]
};

let edges={
  "Main Gate":{"Library":4,"Canteen":4},
  "Library":{"Hostel":3},
  "Canteen":{"Hostel":3}
};

function dijkstra(start,end){
  let dist={},prev={},pq=[start];
  for(let n in nodes) dist[n]=Infinity;
  dist[start]=0;

  while(pq.length){
    let u=pq.shift();
    for(let v in edges[u]){
      let alt=dist[u]+edges[u][v];
      if(alt<dist[v]){
        dist[v]=alt; prev[v]=u; pq.push(v);
      }
    }
  }

  let path=[];
  while(end){ path.unshift(end); end=prev[end]; }
  return path;
}

function findPath(){
  let s = start.value;
  let e = end.value;

  let path = dijkstra(s,e);
  route.innerText = "🛣 Shortest Path: " + path.join(" ➜ ");

  let xs=[],ys=[],zs=[],labels=[],colors=[];
  for(let p in nodes){
    xs.push(nodes[p][0]);
    ys.push(nodes[p][1]);
    zs.push(nodes[p][2]);
    labels.push("🏫 "+p);
    colors.push(p===s ? "green" : p===e ? "blue" : "purple");
  }

  let nodeTrace={
    x:xs,y:ys,z:zs,
    mode:"markers+text",
    type:"scatter3d",
    text:labels,
    marker:{size:8,color:colors}
  };

  let px=[],py=[],pz=[];
  path.forEach(p=>{
    px.push(nodes[p][0]);
    py.push(nodes[p][1]);
    pz.push(nodes[p][2]);
  });

  let pathTrace={
    x:px,y:py,z:pz,
    mode:"lines+markers",
    type:"scatter3d",
    marker:{size:7,color:"red"},
    line:{width:6,color:"red"}
  };

  Plotly.newPlot("graph",[nodeTrace,pathTrace]);
}

let lostItems = [];

function reportLost(){
  let name = document.getElementById("itemName").value;
  let place = document.getElementById("itemPlace").value;
  let contact = document.getElementById("itemContact").value;

  if(name=="" || place=="" || contact==""){
    alert("Please fill all fields!");
    return;
  }

  lostItems.push({name,place,contact});
  showLostItems();

  speak("Lost item reported successfully");
}

function showLostItems(){
  let list = document.getElementById("lostList");
  list.innerHTML="";

  lostItems.forEach((item,i)=>{
    let li=document.createElement("li");
    li.innerHTML=`📦 <b>${item.name}</b> lost near <b>${item.place}</b> – Contact: ${item.contact}`;
    list.appendChild(li);
  });
}

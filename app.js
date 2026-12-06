const $ = id => document.getElementById(id);
$("year").textContent = new Date().getFullYear();

document.querySelectorAll(".tab").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll(".tab").forEach(x => x.classList.toggle("active", x === btn));
  document.querySelectorAll(".panel").forEach(x => x.classList.toggle("active", x.id === btn.dataset.tab));
}));

function money(n){return new Intl.NumberFormat("en-NG",{style:"currency",currency:"NGN",maximumFractionDigits:0}).format(n)}
function updateFare(){
  const d = Number($("distance").value), r = Number($("rate").value);
  $("fare").textContent = d > 0 && r > 0 ? money(d*r) : "Enter distance and rate";
}
["distance","rate"].forEach(id => $(id).addEventListener("input",updateFare));

$("bookingForm").addEventListener("submit", e => {
  e.preventDefault();
  const d = Number($("distance").value), r = Number($("rate").value);
  if(!(d>0) || !(r>0)){ $("bookingResult").textContent = "Please enter a valid distance and rate per kilometre to calculate the estimate."; return; }
  const id = "PAXO-" + Date.now().toString().slice(-7);
  const data = {id,pickup:$("pickup").value,dropoff:$("dropoff").value,distance:d,rate:r,price:d*r,size:$("packageSize").value,weight:$("weight").value,name:$("customerName").value,phone:$("customerPhone").value};
  $("bookingResult").innerHTML = `<strong>Booking request prepared: ${id}</strong><br>Estimated price: ${money(data.price)}<br>Pickup: ${escapeHtml(data.pickup)}<br>Drop-off: ${escapeHtml(data.dropoff)}<br><br><a href="https://wa.me/2348101823020?text=${encodeURIComponent("PAXO booking request\\n"+JSON.stringify(data,null,2))}" target="_blank" rel="noopener">Send request to PAXO on WhatsApp</a>`;
});
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}

let watchId = null;
$("startGps").addEventListener("click", () => {
  if(!("geolocation" in navigator)){ $("gpsStatus").textContent="GPS location is not supported by this browser."; return; }
  $("gpsStatus").textContent="Waiting for GPS permission and location…";
  watchId = navigator.geolocation.watchPosition(pos => {
    const {latitude,longitude,accuracy}=pos.coords;
    $("lat").textContent=latitude.toFixed(6); $("lon").textContent=longitude.toFixed(6); $("accuracy").textContent=Math.round(accuracy)+" metres";
    $("mapLink").href=`https://www.google.com/maps?q=${latitude},${longitude}`; $("mapLink").hidden=false;
    $("gpsStatus").textContent="GPS location updated. Keep this page open to continue tracking.";
    $("startGps").disabled=true; $("stopGps").disabled=false;
  }, err => {$("gpsStatus").textContent="Could not get location: "+err.message+". Check that phone location is on and browser permission is allowed.";}, {enableHighAccuracy:true,maximumAge:5000,timeout:20000});
});
$("stopGps").addEventListener("click",()=>{if(watchId!==null)navigator.geolocation.clearWatch(watchId);watchId=null;$("gpsStatus").textContent="GPS tracking stopped.";$("startGps").disabled=false;$("stopGps").disabled=true;});

function enibotReply(q){
  const s=q.toLowerCase();
  const nums=s.match(/-?\d+(?:\.\d+)?/g);
  if(/price|fare|cost|charge/.test(s)) return "PAXO's current estimate uses distance only: distance in kilometres × the agreed rate per kilometre. Enter both values in Book delivery. Please confirm the rate and final fare with PAXO support.";
  if(/book|booking|deliver|send parcel/.test(s)) return "To prepare a booking, open Book delivery and enter pickup, drop-off, distance, rate per kilometre, package size and your contact details. Then send the request to PAXO on WhatsApp.";
  if(/track|gps|location/.test(s)) return "Open GPS tracking and tap Start GPS. Allow location permission. This version shows the location on the phone being used; it does not yet share live courier tracking with another phone.";
  if(/call|contact|help|whatsapp/.test(s)) return "You can contact PAXO support on 08101823020 by phone or WhatsApp.";
  if(/add|plus|sum|total|multiply|times|calculate/.test(s) && nums && nums.length>=2){
    const a=Number(nums[0]),b=Number(nums[1]);
    if(/multiply|times/.test(s)) return `${a} × ${b} = ${a*b}`;
    if(/add|plus|sum/.test(s)) return `${a} + ${b} = ${a+b}`;
  }
  if(/hello|hi|hey/.test(s)) return "Hello! How can I help with your PAXO delivery today?";
  return "I can help with PAXO bookings, distance-based price estimates, GPS instructions, support contact and simple addition or multiplication. You can also call 08101823020.";
}
$("chatForm").addEventListener("submit",e=>{
  e.preventDefault();const q=$("chatInput").value.trim();if(!q)return;
  const u=document.createElement("div");u.className="user-bubble";u.textContent=q;$("chatLog").appendChild(u);
  const b=document.createElement("div");b.className="bot-bubble";b.textContent=enibotReply(q);$("chatLog").appendChild(b);
  $("chatInput").value="";$("chatLog").scrollTop=$("chatLog").scrollHeight;
});

if("serviceWorker" in navigator && location.protocol.startsWith("http")){
  window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(()=>{}));
}

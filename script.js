const API = "/api/leads"

async function loadLeads(){

const res = await fetch(API)
const leads = await res.json()

let html=""

leads.forEach(l=>{

html+=`
<tr>

<td>${l.name}</td>
<td>${l.email}</td>
<td>${l.source}</td>

<td>
<select onchange="updateStatus('${l._id}',this.value)">

<option ${l.status=="new"?"selected":""}>new</option>
<option ${l.status=="contacted"?"selected":""}>contacted</option>
<option ${l.status=="converted"?"selected":""}>converted</option>

</select>
</td>

<td>

<button onclick="deleteLead('${l._id}')">
Delete
</button>

</td>

</tr>
`

})

document.getElementById("leadTable").innerHTML = html

}

async function addLead(){

const lead = {

name:document.getElementById("name").value,
email:document.getElementById("email").value,
source:document.getElementById("source").value,
notes:document.getElementById("notes").value

}

await fetch(API,{
method:"POST",
headers:{'Content-Type':'application/json'},
body:JSON.stringify(lead)
})

loadLeads()

}

async function updateStatus(id,status){

await fetch(API+"/"+id,{
method:"PUT",
headers:{'Content-Type':'application/json'},
body:JSON.stringify({status})
})

}

async function deleteLead(id){

await fetch(API+"/"+id,{
method:"DELETE"
})

loadLeads()

}

loadLeads()
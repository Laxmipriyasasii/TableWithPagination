let currentpg=1;
let rowperpage=5;
let Tabledata =null;

       
fetch('db.json')
  .then(response => response.json())
  .then(data => {
     data.tableHead.map((data,index)=>{
        console.log(index+1,data)
        const row=document.querySelector('#tableHead');
        const th=document.createElement('th');
        th.classList.add("text-center")
        th.innerHTML=`
         ${data}
         
        `
      row.appendChild(th);
    })
    Tabledata=data.users;
     
     TableFn=()=>{
       const curr=document.getElementById('curr');
       curr.innerHTML=`${currentpg}`
    
      const totalpage=Math.ceil(data.users.length/rowperpage);
      const lastIndex=currentpg*rowperpage;
      const firstIndex=lastIndex-rowperpage;
      const perTableRow = data.users.slice(firstIndex, lastIndex);
      console.log("PERPAGE",perTableRow);
       const tbody=document.querySelector('#tbody');
       tbody.innerHTML=''
    console.log("nov",currentpg);
   
     
    perTableRow.map((users)=>{
        const prevbtn=document.getElementById('prevBtn');
        const nextBtn=document.getElementById('nxtBtn');
        
        if(currentpg<=1){
          prevbtn.disabled=true
        }
        else{
          prevbtn.disabled=false
        }
         if(currentpg>=totalpage){
          nextBtn.disabled=true
        }
        else{
          nextBtn.disabled=false
        }
        
        
        const tr=document.createElement('tr');
        tr.classList.add("text-center")
        tr.innerHTML=`
        
          <td>${users.id}</td>
          <td>${users.name}</td>
          <td>${users.age}</td>
          <td>${users.course}</td>
       
        `
        tbody.appendChild(tr);
    })
    }
   TableFn()
  
    
  })
  .catch(err => console.error('Error loading JSON:', err));
  
 const prev=()=>{
    console.log("td",Tabledata) 
         currentpg--;
          
         TableFn()
       
  }
  const next=()=>{
   
      currentpg++;
       TableFn()
    
  }
   

 
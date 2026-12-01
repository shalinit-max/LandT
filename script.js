const questions = [
['Create a JSON object','Create student data for Arun, age 25, department IT.',`{
  "name": "Arun",
  "age": 25,
  "department": "IT"
}`, 'json'],
['Access JSON properties','Display Priya’s name and city.',`const student = {"name":"Priya","age":22,"city":"Bangalore"};
console.log(student.name);
console.log(student.city);`],
['Convert JSON into JavaScript object','Parse the JSON string and display Ravi’s name.',`let student = '{"name":"Ravi","age":24}';
const obj = JSON.parse(student);
console.log(obj.name);`],
['Convert JavaScript object into JSON','Convert an object containing name, age and city into a JSON string.',`const student = {name:"Arun",age:25,city:"Bangalore"};
console.log(JSON.stringify(student));`],
['Create a simple XML document','Store Kumar’s details in XML.',`<?xml version="1.0" encoding="UTF-8"?>
<student>
  <name>Kumar</name>
  <age>23</age>
  <department>CSE</department>
</student>`, 'xml'],
['Simple AJAX Fetch request','Retrieve user 1 and display the name.',`return fetch("https://jsonplaceholder.typicode.com/users/1")
  .then(response => response.json())
  .then(data => console.log(data.name));`],
['Fetch a phone number','Retrieve user 3 and display the phone number.',`return fetch("https://jsonplaceholder.typicode.com/users/3")
  .then(response => response.json())
  .then(data => console.log(data.phone));`],
['Display multiple users','Retrieve all users and display names using forEach().',`return fetch("https://jsonplaceholder.typicode.com/users")
  .then(response => response.json())
  .then(users => users.forEach(user => console.log(user.name)));`],
['Fetch company information','Retrieve user 4 and display company name and website.',`return fetch("https://jsonplaceholder.typicode.com/users/4")
  .then(response => response.json())
  .then(data => {
    console.log("Company:", data.company.name);
    console.log("Website:", data.website);
  });`],
['Handle Fetch API errors','Retrieve user 1 and handle errors using catch().',`return fetch("https://jsonplaceholder.typicode.com/users/1")
  .then(response => {
    if (!response.ok) throw new Error("HTTP " + response.status);
    return response.json();
  })
  .then(data => console.log(data.name))
  .catch(error => console.log("Error:", error.message));`]
];
const runners = [];
questions.forEach(([title,description,code,type],i)=>{
  const article=document.createElement('article');
  const heading=document.createElement('h2'); heading.textContent=`Q${i+1}. ${title}`;
  const p=document.createElement('p');p.textContent=description;
  const source=document.createElement('pre');source.textContent=code.replace(/^return fetch/,'fetch');
  const button=document.createElement('button');button.textContent='Run question';
  const label=document.createElement('h3');label.textContent='Output';
  const output=document.createElement('pre');output.textContent='Not run yet';
  async function run(){
    button.disabled=true;output.textContent='Running…';const lines=[];
    const logger={log:(...args)=>{lines.push(args.join(' '));window.console.log(`Q${i+1}:`,...args);}};
    try {
      if(type==='json') logger.log(JSON.stringify(JSON.parse(code),null,2));
      else if(type==='xml'){const doc=new DOMParser().parseFromString(code,'application/xml');if(doc.querySelector('parsererror'))throw new Error('Invalid XML');logger.log(code);}
      else await new Function('console',code)(logger);
      output.textContent=lines.join('\n')||'Completed';
    } catch(error){output.textContent='Error: '+error.message;window.console.error(error);}
    finally{button.disabled=false;}
  }
  button.onclick=run;runners.push(run);article.append(heading,p,source,button,label,output);document.querySelector('#questions').append(article);
});
document.querySelector('#all').onclick=async()=>{for(const run of runners)await run();};

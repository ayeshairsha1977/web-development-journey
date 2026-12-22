const todo=document.querySelector('#todo');
const progress=document.querySelector('#progress');
const done=document.querySelector('#done');
const tasks=document.querySelectorAll('.task');
const toggleModalButton=document.querySelector('#toggle-modal');
const modal=document.querySelector('.modal');
const modalbg=document.querySelector('.modal .bg');
const ModalAddTaskButton=document.querySelector('#add-new-task');
let dragElement=null; 

const taskDelete=document.querySelectorAll(".task button");
taskDelete.forEach(button=>{
    button.addEventListener('click',()=>{
        const task=button.closest('.task');
        const title=task.querySelector('h2').textContent;
        console.log(title);
    })
})

function addDragEventsOnColumn(column){
    
    column.addEventListener("dragenter",(e)=>{
        e.preventDefault();
        column.classList.add("hover-over");
    })
    
    column.addEventListener("dragleave",(e)=>{
        e.preventDefault();
        column.classList.remove("hover-over");
    })

    column.addEventListener("dragover",(e)=>{
        e.preventDefault();
    })

    column.addEventListener("drop",(e)=>{
        e.preventDefault();
        console.log("drop",dragElement,column);
        column.appendChild(dragElement);
        column.classList.remove("hover-over");

        updateCountValue();
    
    })
}

function updateCountValue(){
        [todo,progress,done].forEach(col=>{
            const task=col.querySelectorAll('.task');
            const count=col.querySelector('.right');
            count.innerText=task.length;
        })
}
tasks.forEach(task=>{
    task.addEventListener("drag",(e)=>{
        // console.log("dragging",e);
        dragElement=task;
    })
})

toggleModalButton.addEventListener('click',()=>{
    modal.classList.toggle("active");
})

modalbg.addEventListener('click',()=>{
    modal.classList.toggle("active");
})

ModalAddTaskButton.addEventListener('click',()=>{
    const addTitleInput=document.querySelector('#add-title-input');
    const addDesInput=document.querySelector('#add-des-input');
    const div=document.createElement('div');
    div.classList.add('task');
    div.setAttribute("draggable","true");

    div.innerHTML=`
        <h2>${addTitleInput.value}</h2>
        <p>${addDesInput.value}</p>
        <button>Delete</button>
    `
    addTitleInput.value='';
    addDesInput.value='';
    div.addEventListener('drag',()=>{
        dragElement=div;
    });
    todo.appendChild(div);
    modal.classList.remove("active");
    updateCountValue();
});


addDragEventsOnColumn(todo);
addDragEventsOnColumn(progress);
addDragEventsOnColumn(done);

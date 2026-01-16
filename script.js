const taskInput=document.getElementById("task-input");
const addBtn=document.getElementById("add-btn");
const taskList=document.getElementById("task-list");

loadTasks();

addBtn.addEventListener("click",addTask);

taskInput.addEventListener("keydown",function(event){
    if(event.key=="Enter"){
        addTask();
    }
});

function addTask(){
    const taskText=taskInput.value.trim();

    if(taskText===""){
        return;
    }

    createTaskElement(taskText);
    saveTasks();
    taskInput.value="";

}

function createTaskElement(text){
    const newLi=document.createElement("li");
    const newSpan=document.createElement("span");
    newSpan.innerText=text;

    const deleteBtn=document.createElement("button");
    //이름이 deleteBtn인 버튼을 하나 만들었다는 뜻
    deleteBtn.className="delete-btn";
    deleteBtn.innerText="삭제";//deleteBtn에 기능 추가
  

 /*
 <li>
  <span>공부하기</span>
  <button>삭제</button>
 </li>
이런 느낌임 
그래서 삭제시 li삭제이고 안에 내용 바꿀땐 span의 내용을 바꿔야함
*/

    deleteBtn.addEventListener("click",function(){
        newLi.remove();
        saveTasks();
        // 화면에서만 지우면 저장소에 남는다. 화면 변경= 무조건 저장 갱신
    });

//li 안에 span과 button을 넣는다
    newLi.appendChild(newSpan);
    newLi.appendChild(deleteBtn);
    taskList.appendChild(newLi);

}

/*
1. 빈 배열 만들기
2. 화면에 있는 할 일 글자들 찾기
3. 하나씩 꺼내서 배열에 담기
4. 배열을 저장하기 
*/

function saveTasks(){
    const tasks=[];//할 일을 차곡차곡 담을 빈 박스
    const listItems=taskList.querySelectorAll("li span");//taskList안에 있는 모든 li와 span을 찾아라
    /*
<ul id="task-list">
  <li>
    <span>공부하기</span>
    <button>삭제</button>
  </li>
</ul>
현재 Html구조는 위와 같다. 우리가 저장하고 싶은 것은 
li안의 span이기에 li span을 쓴다
*/

for(let i=0;i<listItems.length;i++){
    tasks.push(listItems[i].innerText);
}

localStorage.setItem("tasks",JSON.stringify(tasks));
/*localStorage란? 브라우저 안에 작은 메모장(새로고침해도 안사라짐, 브라우저 닫았다 열어도 유지)
JSON.stringify란? localStorage는 문자열만 저장 가능. JSON.stringify는 배열 문자열 변환
*/

}

function loadTasks(){
    const savedTasks=localStorage.getItem("tasks");

    if(savedTasks){
        const parsedTasks=JSON.parse(savedTasks);
        //parse:문자열로 된 데이터를 규칙에 맞게 해석해서 원래 구조로 바꿈. 즉, 배열로 바꾼다
        for(let i=0;i<parsedTasks.length;i++){
            createTaskElement(parsedTasks[i]);
        }
    }
}

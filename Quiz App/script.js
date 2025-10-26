let quizData = [
    {
        "question": "What is a correct syntax for creating a comment in JavaScript?",
        "a" : "# this is a comment",
        "b": "// this is a comment",
        "c": "'' this is a comment",
        "d": "## this is a comment",
        "correct": "b",
    },
    {
        "question": "What is NOT a correct syntax for declaring variables?",
        "a" : "let x;",
        "b": "dim x;",
        "c": "var x; x;",
        "d": "const x; x;",
        "correct": "b",
    },
    {
        "question": "What keyword is used to define a function in JavaScript?",
        "a" : "def",
        "b": "func",
        "c": "function",
        "d": "functioned",
        "correct": "c",
    },
    {
        "question": "Which one is NOT a legal variable name?",
        "a" : "first-name",
        "b": "first_name",
        "c": "first$name",
        "d": "first3name",
        "correct": "a",
    },
    {
        "question": "How many parameters can the Math.random() method take?",
        "a" : "0",
        "b": "1",
        "c": "2",
        "d": "3",
        "correct": "a",
    },
    {
        "question": "What is the correct file extension for JavaScript files?",
        "a" : ".jvs",
        "b": ".jv",
        "c": ".js",
        "d": ".java",
        "correct": "c",
    },
]

let quiz = document.getElementById(`quiz`);
let result = document.getElementById(`result`);

let answerEls = document.querySelectorAll(`.answer`);
let labelEls  = document.querySelectorAll(`.op_lable1`);
let questionEle  = document.getElementById(`question`);
const a_text = document.getElementById(`a_text`);
const b_text = document.getElementById(`b_text`);
const c_text = document.getElementById(`c_text`);
const d_text = document.getElementById(`d_text`);

const prevBnt = document.getElementById(`prev`);
const nextBnt = document.getElementById(`next`);
const submit = document.getElementById(`submit`);

const score = document.getElementById(`score`);
const showsAns = document.getElementById(`showsAns`);



let currentQtn = 0
let answered = 0
let submittted = false;
let userSelected = []; 
quizgame();
function quizgame(){
    questionEle.innerText = quizData[currentQtn].question;
    a_text.innerText = quizData[currentQtn].a;
    b_text.innerText = quizData[currentQtn].b;
    c_text.innerText = quizData[currentQtn].c;
    d_text.innerText = quizData[currentQtn].d;
    deselectAnswer()

    if(userSelected[currentQtn]){
        let selected = userSelected[currentQtn];
        document.getElementById(selected).checked=true;
    }
    if(currentQtn == quizData.length-1){ //**length-1 
        nextBnt.style.display = "none";
        submit.style.display = "block"; // **block 
    }

}


function deselectAnswer(){
    answerEls.forEach((answerEls)=>{
        answerEls.checked = false
    })
}
nextBnt.addEventListener("click",()=>{
    let answer = getSelected();
    if (answer) {
        if (answer == quizData[currentQtn].correct){
            answered ++
        }
        currentQtn ++;
        if (currentQtn < quizData.length){   
            quizgame()
        }

    }

})

submit.addEventListener("click",()=>{
    if (getSelected()){ 
        submittted = true;
        quiz.style.display = "none";
        result.style.display = "block";
        score.innerText = answered + "/" + quizData.length + "questions answer corretly";

    }
})
 function getSelected(){
    let answer;
    answerEls.forEach((answerEls)=>{ // itraction foreach all answerEls ni  one by one check 
        if (answerEls.checked){
            answer = answerEls.id; // ikkada checked id ni thisukuni answer ki assign
            userSelected[currentQtn]= answer  //present position 0 aithe answer a anthe adi store chesthunnam
        }
    })
    return answer
    

 }

prevBnt.addEventListener("click",()=>{
    if (currentQtn >0){
        currentQtn--;
        quizgame()
        
    }
})

if(submittted){
    let actualAns = quizData[currentQtn].correct;
    let userSelect = userSelected[currentQtn];
    if (actualAns == userSelect){
        let op = actualAns + "_text"; //a +  -text == a_text ega,actualAns=a or b or cor d
        document.getElementById(op).classList.add('correct')
    }
    else{
        let corrent_op = actualAns + "_text";
        document.getElementById(corrent_op).classList.add('correct')
        let user_op = userSelected + "_text";
        document.getElementById(user_op).classList.add('wrong');
    }
}

function loadAnswers(){
    currentQtn = 0;
    quiz.style.display = "block";
    result.style.display = "none";
    answerEls.forEach((answerEls)=>{ 
        if (answerEls.disabled = true){
        
        }
    })
    submit.style.display ="none";
    nextBnt.style.display ="block";
    quizgame();
    
    

}








//----------------------------------------


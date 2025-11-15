let counter_val = 0;
let num_id =  document.getElementById("counter_val");

function increase(){
    counter_val += 1;
    num_id.textContent = counter_val
    if(0 < counter_val){
        num_id.classList.remove("negtive_change")
        num_id.classList.add("positve_change")

    }
}

function decrease(){
    counter_val -= 1;
    num_id.textContent = counter_val
    if(0 > counter_val){
        num_id.classList.remove("positve_change")
        num_id.classList.add("negtive_change")
    }
    
}

function reset(){
    counter_val = 0;
    num_id.textContent = counter_val
    if(0 == counter_val){
        num_id.classList.remove("positve_change")
        num_id.classList.remove("negtive_change")
        num_id.classList.add("num_para")
    }
    
}   
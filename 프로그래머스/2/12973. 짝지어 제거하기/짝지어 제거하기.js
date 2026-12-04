function solution(s){
    var answer = 0;
    let arr = [];
    
    for(let i of s){
        let a = arr.pop();
        let b = i;
        if(a!==b){
            arr.push(a)
            arr.push(b)
        }
    }
    if(arr.length === 1){
        return 1;
    }

    return answer;
}
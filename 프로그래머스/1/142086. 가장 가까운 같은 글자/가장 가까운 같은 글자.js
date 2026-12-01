function solution(s) {
    var answer = [];
    
    let str = "";
    for(let i=0; i<s.length; i++){
        var ch = s.charAt(i);
        if(str.lastIndexOf(ch) !== -1){
            answer.push(i - str.lastIndexOf(ch));
        }else{
            answer.push(-1);
        }
        str += ch;
    }
    
    return answer;
}
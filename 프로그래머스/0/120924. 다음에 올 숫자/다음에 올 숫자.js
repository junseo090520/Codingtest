function solution(common) {
    var answer = 0;
    let len = common.length;
    
    if(common[1]-common[0] === common[2]-common[1]){
        answer = common[len-1] + common[1]-common[0];        
    }else{
        answer = common[len-1] * common[1]/common[0];
    }
    return answer;
}
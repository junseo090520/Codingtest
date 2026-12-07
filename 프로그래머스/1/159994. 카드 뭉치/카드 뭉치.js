function solution(cards1, cards2, goal) {
    var answer = '';
    let len = goal.length;
    for(let i=0; i<len; i++){
        let ch1 = cards1.shift()
        let ch2 = cards2.shift()
        let target = goal.shift();
        if(target === ch1){
            cards2.unshift(ch2);
        }else if(target === ch2){
            cards1.unshift(ch1);
        }else{
            return "No";
        }
    }
    return "Yes";
}
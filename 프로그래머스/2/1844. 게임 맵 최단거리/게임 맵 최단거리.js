function solution(maps) {
    maps[0][0] = 0;
    
    let dx = [0,1,0,-1];
    let dy = [-1,0,1,0];

    let qu = [];
    qu.push([0,0,1])
    
    let cnt = 0;
    while(qu.length){
        let [x,y,cnt] = qu.shift();
        if(x === maps[0].length-1 && y === maps.length-1){
            return cnt;
        }
        for(let i=0; i<dx.length; i++){
            let nx = x+dx[i];
            let ny = y+dy[i];
            if(nx>=0 && nx<maps[0].length && ny>=0 && ny<maps.length && maps[ny][nx] === 1){
                qu.push([nx,ny,cnt+1]);
                maps[ny][nx] = 0;
            }
        }
    }
    return -1;
}
class Solution {
    public int solution(int n) {
        int answer = 0;
        for(int i=1; i<=n; i++){
            int sum = i;
            if(sum == n){
                answer++;
                continue;
            }
            for(int j=i+1; j<=n; j++){
                if(sum == n){
                    answer++;
                }
                if(sum > n){
                    break;
                }
                sum += j;
            }
        }
        return answer;
    }
}
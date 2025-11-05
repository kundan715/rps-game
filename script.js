    
    let compMove='';
    let score=JSON.parse(localStorage.getItem('score'))||
    {
        win:0,
        loose:0,
        tie:0
    };

    function updatedScore(){
        document.querySelector('.js-score').
        innerHTML=`win:${score.win}, loose:${score.loose},
        tie:${score.tie}`
    }
    
    function reset(){
        // localStorage.removeItem('score');
        score.win=score.loose=score.tie=0;
        updatedScore();
    }

    // for auto play

    
    function play_itself(){
        let player_move=pickCompMove();
        playGame(player_move);
    }
    
    let IntervalId;
    let isAutoPlaying=false;
    function auto_play(){
        if(!isAutoPlaying){
           IntervalId = setInterval( play_itself,1000);
           isAutoPlaying=true;
           document.querySelector('.auto-play-button')
           .innerHTML='Stop Game';
        }
        else{
            clearInterval(IntervalId);
            isAutoPlaying=false;
            document.querySelector('.auto-play-button')
           .innerHTML='Auto Play';
        }
        
    }

    // using event listeners

    document.querySelector('.js-rock')
    .addEventListener('click',()=>{playGame('rock')});// note: we cant write simply function 
    document.querySelector('.js-paper')
    .addEventListener('click',()=>{playGame('paper')});
    document.querySelector('.js-scissor')
    .addEventListener('click',()=>{playGame('scissor')});


    // play game using keydown on body
    document.body.addEventListener('keydown',
        (event)=>{
            if(event.key==='r')playGame('rock');
            else if(event.key==='p')playGame('paper');
            else playGame('scissor');
        }
    );

    function pickCompMove(){
    let computerMove='';
    let random= Math.random();
    if(random<=1/3)computerMove='rock';
    else if(random<=2/3) computerMove='paper';
    else computerMove='scissor';
    return computerMove;
    }
    function playGame(playerMove){

        let compMove=pickCompMove();

        let result='';

        if(playerMove===compMove){result='match tie';
        }
        else{
            if(playerMove==='rock'){
                result= compMove==='paper' ? 'you loose':'you win';
            }
            else if(playerMove==='paper'){
                result= compMove==='scissor' ? 'you loose':'you win'; 
            }
            else{
                result= compMove==='rock' ? 'you loose':'you win';
            }
            
        }

        if(result==='you win')score.win++;
        else if(result==='you loose')score.loose++;
        else score.tie++;
        
        document.querySelector('.js-result').innerHTML=`${result}`;
        

        

        localStorage.setItem('score',JSON.stringify(score));//convert into string and stored;
        // this line  should be in function so that when game played and socre updated
        show_pickup(playerMove,compMove);

        updatedScore();
    }
    function show_pickup(playerMove, compMove){
        let move_class= document.querySelector('.js-moves');
        move_class.innerHTML=`
        <p>your move:</p>
        <img src="rps_img/${playerMove}-emoji.png" alt="" class="result-moves">
        <p>computer move:</p>
        <img src="rps_img/${compMove}-emoji.png" alt="" class="result-moves">`
    }

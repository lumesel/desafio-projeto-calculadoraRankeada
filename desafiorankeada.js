function calculoRank(){
let vitoria = 230
let derrota = 135
let saldoVitorias = (vitoria - derrota)
let nivel

    if (saldoVitorias > 100){
    nivel = "Imortal"
    console.log(`O Herói tem um saldo de ${saldoVitorias} vitórias e está no nível ${nivel}.`)
    }else{
     console.log(`O Herói tem um saldo de ${saldoVitorias} vitórias`)
     
     while (saldoVitorias<=100)
     {
        saldoVitorias += 1
    
        if (saldoVitorias <= 10){
            nivel = "Ferro"
        }else if (saldoVitorias > 10 && saldoVitorias <= 20){
            nivel = "Bronze" 
        }else if (saldoVitorias > 20 && saldoVitorias <= 50){
            nivel = "Prata"
        }else if (saldoVitorias > 50 && saldoVitorias <= 80){
            nivel = "Ouro"
        }else if (saldoVitorias > 80 && saldoVitorias <= 90){
            nivel = "Diamante"
        }else if (saldoVitorias > 90 && saldoVitorias <= 100){
            nivel = "Lendário"
        }else{
            nivel = "Imortal"
        }
    

     console.log ("Parabéns, você venceu a partida!")
     console.log(`O Herói tem um saldo de ${saldoVitorias} vitórias e está no nível ${nivel}.`)
    
     }
    
    }
}

calculoRank()
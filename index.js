function calcularRank(vitorias, derrotas){
    let saldoVitorias = vitorias - derrotas;
    let nivel = "205";

    
    if(vitorias<=10){
        nivel = "Ferro";
    } else if(vitorias>=11 && vitorias <=30){
        nivel = "Bronze";
    } else if(vitorias>=31 && vitorias <=50){
        nivel = "Prata";
    } else if(vitorias>=51 && vitorias <=70){
        nivel = "Ouro";
    } else if(vitorias>=71 && vitorias <=80){
        nivel = "Diamante";
    } else if(vitorias>=81 && vitorias <=90){
        nivel = "Lendario";
    } else{
        nivel = "Imortal";
    }

      return saldoVitorias + " e ele está no nível: " + nivel;
}
    
    let jogadores =[
        [5, 2],
        [15, 5],
        [30, 10],
        [70, 20],
        [95, 10],
        [120, 10],

    ];

    for (let i=0; i< jogadores.length; i++){
        let resultado = calcularRank(jogadores[i][0], jogadores[i][1]);

        console.log("O saldo de vitorias do heroi e de: " + resultado);
    }
























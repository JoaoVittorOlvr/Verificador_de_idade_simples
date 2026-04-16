function clicar(){
    var data = new Date()
    var ano = data.getFullYear()
    var anod = document.getElementById('nasc')
    var res = document.querySelector('div#res')
    if (anod.value == 0 || anod.value > ano){
        window.alert('ERRO! O ano nao pode ser 0 ou maior que o ano atual.' )
    } 
        else {
        var fsex = document.getElementsByName('radsex')
        var idade = Number(ano) - Number(anod.value)
        var genero = ''
        var img = document.createElement ('img')
        img.setAttribute ('id' , 'foto')
     
        if (fsex[0].checked){
        genero = 'Homem'
                if (idade >= 0 && idade < 10){
                //crianca
                img.setAttribute('src' , 'foto-bebe-m.png')
             }  else if (idade >= 10 && idade <21) {
               //jovem
               img.setAttribute('src' , 'foto-jovem-m.png')
             }  else if (idade >= 21 && idade < 55) {
               //adulto
                img.setAttribute('src' , 'foto-adulto-m.png')
             }  else {
                // idoso
                img.setAttribute('src' , 'foto-idoso-m.png')
             } 
                
    } 
        else if (fsex[1].checked){
        genero = 'Mulher'
                if (idade >= 0 && idade < 10){
                //crianca
                img.setAttribute('src' , 'foto-bebe-f.png')
             }  else if (idade >= 10 && idade <21) {
               //jovem
               img.setAttribute('src' , 'foto-jovem-f.png')
             }  else if (idade >= 21 && idade < 55) {
               //adulto
                img.setAttribute('src' , 'foto-adulto-f.png')
             }  else {
                // idoso
                img.setAttribute('src' , 'foto-idoso-f.png')
             } 
    }
    res.style.textAlign = 'center'
    res.innerHTML = `Detectamos gênero ${genero} com ${idade} anos.`
    res.appendChild(img)
}
}
        
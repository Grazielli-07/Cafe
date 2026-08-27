const carrosseis = document.querySelectorAll('.carrossel-wrapper');
carrosseis.forEach(wrapper => {
    const trilho = wrapper.querySelector('.produtos');
    const produtos = wrapper.querySelectorAll('.produto');
    const anterior = wrapper.querySelector('.prev');
    const proximo = wrapper.querySelector('.next');
    let atual = 0;
    function atualizarDestaque(){
        produtos.forEach(produto => {
            produto.classList.remove('destaque');
        });
        produtos[atual].classList.add('destaque');
        produtos[atual].scrollIntoView({
            behavior: 'smooth',
            inline: 'center',
            block: 'nearest'
        });
    }
    proximo.addEventListener('click', () => {
        if(atual < produtos.length - 1){
            atual++;
            atualizarDestaque();
        }
    });
    anterior.addEventListener('click', () => {
        if(atual > 0){
            atual--;
            atualizarDestaque();
        }
    });
    atualizarDestaque();
});
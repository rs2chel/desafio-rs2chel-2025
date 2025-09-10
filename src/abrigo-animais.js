class AbrigoAnimais {
  constructor() {
    this.animais = [
      { nome: 'Rex', tipo: 'cão', brinquedos: ['RATO', 'BOLA'] },
      { nome: 'Mimi', tipo: 'gato', brinquedos: ['BOLA', 'LASER'] },
      { nome: 'Fofo', tipo: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
      { nome: 'Zero', tipo: 'gato', brinquedos: ['RATO', 'BOLA'] },
      { nome: 'Bola', tipo: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
      { nome: 'Bebe', tipo: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
      { nome: 'Loco', tipo: 'jabuti', brinquedos: ['SKATE', 'RATO'] }
    ];
  }

  validacaoEntrada(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const nomesAnimais = ordemAnimais.split(',').map(a => a.trim());
    const brinquedosPessoa1Array = brinquedosPessoa1.split(',').map(a => a.trim());
    const brinquedosPessoa2Array = brinquedosPessoa2.split(',').map(a => a.trim());
    const todosBrinquedos = this.animais.flatMap(a => a.brinquedos);

    if (new Set(brinquedosPessoa1Array).size !== brinquedosPessoa1Array.length ||
      new Set(brinquedosPessoa2Array).size !== brinquedosPessoa2Array.length) {
      return { erro: 'Brinquedo inválido' };
    }

    const todosValidos = arr => arr.every(b => todosBrinquedos.includes(b));
    if (!todosValidos(brinquedosPessoa1Array) || !todosValidos(brinquedosPessoa2Array)) {
      return { erro: 'Brinquedo inválido' };
    }

    if (new Set(nomesAnimais).size !== nomesAnimais.length) {
      return { erro: 'Animal inválido' };
    }

    for (let nome of nomesAnimais) {
      if (!this.animais.find(a => a.nome === nome)) {
        return { erro: 'Animal inválido' };
      }
    }

    return null;
  }


  checaOrdem(brinquedosAnimal, brinquedosPessoa) {
    let i = 0;
    for (let b of brinquedosPessoa) {
      if (b === brinquedosAnimal[i]) {
        i++;
      }
      if (i === brinquedosAnimal.length) break;
    }
    return i === brinquedosAnimal.length;
  }

  validarAdocao(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const nomesAnimais = ordemAnimais.split(',').map(a => a.trim());
    const lista = [];
    let adotadosPessoa1 = 0;
    let adotadosPessoa2 = 0;
    const p1 = brinquedosPessoa1.split(',').map(a => a.trim());
    const p2 = brinquedosPessoa2.split(',').map(a => a.trim());

    for (let nome of nomesAnimais) {
      const animal = this.animais.find(a => a.nome === nome);

      let pessoa1Ok = this.checaOrdem(animal.brinquedos, p1);
      let pessoa2Ok = this.checaOrdem(animal.brinquedos, p2);


      if (animal.tipo === 'gato' && pessoa1Ok && pessoa2Ok) {
        lista.push(`${nome} - abrigo`);
        continue;
      }


      if (animal.nome === 'Loco') {
        lista.push(`${nome} - pessoa 1`);
        adotadosPessoa1++;
        continue;
      }


      if (pessoa1Ok && adotadosPessoa1 < 3) {
        lista.push(`${nome} - pessoa 1`);
        adotadosPessoa1++;
      } else if (pessoa2Ok && adotadosPessoa2 < 3) {
        lista.push(`${nome} - pessoa 2`);
        adotadosPessoa2++;
      } else {
        lista.push(`${nome} - abrigo`);
      }
    }

    lista.sort();
    return { lista };
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const resultado = this.validacaoEntrada(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais);
    if (resultado) return resultado;

    return this.validarAdocao(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais);
  }
}

export { AbrigoAnimais as AbrigoAnimais };

// Testes rápidos
new AbrigoAnimais().encontraPessoas('RATO,BOLA', 'RATO,NOVELO', 'Rex,Fofo');
new AbrigoAnimais().encontraPessoas('CAIXA,RATO', 'RATO,BOLA', 'Lulu,Fofo');
new AbrigoAnimais().encontraPessoas('CAIXA,RATO', 'RATO,BOLA', 'Mimi');

import { AbrigoAnimais } from "./abrigo-animais";

describe('Abrigo de Animais - Casos Extras', () => {

  test('Não deve permitir duplicação de animais', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA', 'RATO,BOLA', 'Rex,Rex');
    expect(resultado.erro).toBe('Animal inválido');
  });

  test('Não deve permitir duplicação de brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,RATO,BOLA', 'RATO,BOLA', 'Rex');
    expect(resultado.erro).toBe('Brinquedo inválido');
  });

  test('Uma pessoa não pode levar mais de três animais', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA,CAIXA,NOVELO,LASER',
      'RATO,BOLA,CAIXA,NOVELO,LASER',
      'Rex,Bola,Bebe,Loco');
    // Aqui o resultado deve indicar que a pessoa 1 ou 2 não pode adotar mais de 3
    expect(resultado.lista.filter(a => a.includes('pessoa 1')).length).toBeLessThanOrEqual(3);
    expect(resultado.lista.filter(a => a.includes('pessoa 2')).length).toBeLessThanOrEqual(3);
  });

  test('Gatos não dividem brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'BOLA,RATO,LASER',
      'BOLA,RATO,LASER',
      'Mimi,Fofo');
    // Nenhuma pessoa deve conseguir levar Fofo e Mimi juntos, deve ir para abrigo
    expect(resultado.lista).toContain('Mimi - abrigo');
    expect(resultado.lista).toContain('Fofo - abrigo');
  });

  test('Loco aceita outro animal como companhia', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'SKATE,RATO',
      'SKATE,RATO',
      'Loco,Rex');
    // Loco pode ser adotado se houver outro animal (Rex) na lista
    expect(resultado.lista).toContain('Loco - pessoa 1');
  });

});

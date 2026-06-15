// 📄 modules/geradores.js

/**
 * Gerador que itera sobre tarefas de uma prioridade específica.
 * @param {Array} tarefas
 * @param {string} prioridade - 'alta' | 'media' | 'baixa'
 */
function* tarefasPorPrioridade(tarefas, prioridade) {
    for (const tarefa of tarefas) {
        if (tarefa.prioridade === prioridade) {
            yield tarefa;
        }
    }
}

/**
 * Gerador de IDs sequenciais com prefixo.
 * @param {string} prefixo
 */
function* gerarIdsTarefas(prefixo = 'TASK') {
    let sequencia = 1;
    while (true) {
        // Formata o número com zeros à esquerda (ex: 0001)
        yield `${prefixo}-${String(sequencia++).padStart(4, '0')}`;
    }
}

/**
 * Gerador que pagina um array.
 * @param {Array} lista
 * @param {number} porPagina
 */
function* paginar(lista, porPagina = 3) {
    for (let i = 0; i < lista.length; i += porPagina) {
        yield lista.slice(i, i + porPagina);
    }
}

module.exports = { tarefasPorPrioridade, gerarIdsTarefas, paginar };
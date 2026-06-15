// 📄 modules/tarefas.js

const tarefas = []; // Array interno do módulo
let proximoId = 1;

/**
 * Adiciona uma nova tarefa.
 * @param {string} titulo - Título da tarefa
 * @param {string} prioridade - 'alta' | 'media' | 'baixa'
 * @returns {object} A tarefa criada
 */
function adicionarTarefa(titulo, prioridade = 'media') {
    const novaTarefa = {
        id: proximoId++,
        titulo: titulo,
        prioridade: prioridade,
        concluida: false,
        criadaEm: new Date().toISOString()
    };
    
    tarefas.push(novaTarefa);
    return novaTarefa;
}

/**
 * Marca uma tarefa como concluída.
 * @param {number} id
 * @returns {object|null}
 */
function concluirTarefa(id) {
    const tarefa = tarefas.find(t => t.id === id);
    if (tarefa) {
        tarefa.concluida = true;
        return tarefa;
    }
    return null;
}

/**
 * Retorna todas as tarefas (ou filtra por status).
 * @param {boolean|null} concluida - null = todas
 */
function listarTarefas(concluida = null) {
    if (concluida === null) {
        return tarefas;
    }
    return tarefas.filter(t => t.concluida === concluida);
}

module.exports = { adicionarTarefa, concluirTarefa, listarTarefas };
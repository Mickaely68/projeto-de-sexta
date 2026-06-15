// 📄 index.js

const { adicionarTarefa, concluirTarefa, listarTarefas } = require('./modules/tarefas');
const { tarefasPorPrioridade, gerarIdsTarefas, paginar } = require('./modules/geradores');

// 1. Populando o sistema
adicionarTarefa('Configurar banco de dados', 'alta');
adicionarTarefa('Criar rotas da API', 'alta');
adicionarTarefa('Escrever testes unitários', 'media');
adicionarTarefa('Atualizar documentação', 'baixa');
adicionarTarefa('Deploy no servidor', 'alta');
adicionarTarefa('Revisar pull requests', 'media');

// 2. Concluindo uma tarefa (Id: 1 - Configurar banco de dados)
concluirTarefa(1);

console.log('--- 3. Tarefas de Alta Prioridade ---');
// Buscamos a lista atual de tarefas
const todasAsTarefas = listarTarefas();
// Criamos o iterador para prioridade 'alta'
const geradorAlta = tarefasPorPrioridade(todasAsTarefas, 'alta');

for (const tarefa of geradorAlta) {
    console.log(`[${tarefa.prioridade.toUpperCase()}] ID: ${tarefa.id} - ${tarefa.titulo} (Concluída: ${tarefa.concluida})`);
}

console.log('\n--- 4. Paginação das Tarefas (2 por página) ---');
// Criamos o iterador de paginação configurado para 2 itens por página
const geradorPaginas = paginar(todasAsTarefas, 2);

// Imprimindo as primeiras 2 páginas usando .next()
const pagina1 = geradorPaginas.next();
if (!pagina1.done) {
    console.log('Página 1:', pagina1.value);
}

const pagina2 = geradorPaginas.next();
if (!pagina2.done) {
    console.log('Página 2:', pagina2.value);
}

console.log('\n--- 5. DESAFIO: Gerador de IDs Únicos ---');
// Inicializa o gerador infinito
const geradorIds = gerarIdsTarefas('TASK');

// Gera e imprime 5 IDs sequenciais
for (let i = 0; i < 5; i++) {
    console.log(`ID Gerado: ${geradorIds.next().value}`);
}
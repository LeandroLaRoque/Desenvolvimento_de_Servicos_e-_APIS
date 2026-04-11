let produtos = [];
let proximoId = 1;

function listar() {
    return produtos;
}

function inserir(produto) {
    // (1) nome e preço devem existir
    if (!produto.nome || produto.nome === "") {
        throw new Error("Inserção falhou: o produto deve ter um nome.");
    }
    if (produto.preco === undefined || produto.preco === null) {
        throw new Error("Inserção falhou: o produto deve ter um preço.");
    }
    // (2) preço deve ser número
    if (typeof produto.preco !== "number") {
        throw new Error("Inserção falhou: o preço deve ser um número.");
    }

    produto.id = proximoId++;
    produtos.push(produto);
    return produto;
}

function buscarPorId(id) {
    // (3) id deve existir e ser número
    if (id === undefined || typeof id !== "number") {
        throw new Error("Busca falhou: o id deve ser um número.");
    }
    const produto = produtos.find(p => p.id === id);
    // (4) se não existir, mensagem "não há produtos"
    if (!produto) {
        throw new Error("não há produtos");
    }
    return produto;
}

function atualizar(id, dadosAtualizados) {
    // (5) id deve existir e ser número
    if (id === undefined || typeof id !== "number") {
        throw new Error("Atualização falhou: o id deve ser um número.");
    }
    // (6) pelo menos um campo (nome ou preço) deve existir
    const temNome = dadosAtualizados.nome && dadosAtualizados.nome !== "";
    const temPreco = dadosAtualizados.preco !== undefined && typeof dadosAtualizados.preco === "number";
    if (!temNome && !temPreco) {
        throw new Error("Atualização falhou: informe pelo menos o nome ou o preço para atualizar.");
    }

    const indice = produtos.findIndex(p => p.id === id);
    // (7) se não existir, mensagem "não há produtos"
    if (indice === -1) {
        throw new Error("não há produtos");
    }

    // Atualiza os campos
    if (temNome) produtos[indice].nome = dadosAtualizados.nome;
    if (temPreco) produtos[indice].preco = dadosAtualizados.preco;
    return produtos[indice];
}

function deletar(id) {
    // (8) id deve existir e ser número
    if (id === undefined || typeof id !== "number") {
        throw new Error("Remoção falhou: o id deve ser um número.");
    }
    const indice = produtos.findIndex(p => p.id === id);
    // (9) se não existir, mensagem "não há produtos"
    if (indice === -1) {
        throw new Error("não há produtos");
    }
    const removido = produtos.splice(indice, 1)[0];
    return removido;
}

function main() {
    console.log("=== Teste CRUD ===\n");

    // Inserindo produtos válidos
    try {
        console.log("1. Inserindo produtos...");
        inserir({ nome: "Arroz", preco: 4.5 });
        inserir({ nome: "Feijão", preco: 6.7 });
        inserir({ nome: "Coca-cola", preco: 8.9 });
        console.log("Produtos inseridos:", listar());
    } catch (err) {
        console.log("Erro:", err.message);
    }

    // Teste de inserção sem nome
    try {
        console.log("\n2. Tentando inserir sem nome...");
        inserir({ preco: 10 });
    } catch (err) {
        console.log("Erro capturado:", err.message);
    }

    // Teste de inserção com preço não número
    try {
        console.log("\n3. Tentando inserir com preço texto...");
        inserir({ nome: "Macarrão", preco: "dez" });
    } catch (err) {
        console.log("Erro capturado:", err.message);
    }

    // Busca por id existente
    try {
        console.log("\n4. Buscando id 2...");
        const p = buscarPorId(2);
        console.log("Encontrado:", p);
    } catch (err) {
        console.log("Erro:", err.message);
    }

    // Busca por id inexistente
    try {
        console.log("\n5. Buscando id 99...");
        buscarPorId(99);
    } catch (err) {
        console.log("Erro capturado:", err.message);
    }

    // Busca com id que não é número 
    try {
        console.log("\n6. Buscando com id 'dois'...");
        buscarPorId("dois");
    } catch (err) {
        console.log("Erro capturado:", err.message);
    }

    // Atualização válida (apenas nome)
    try {
        console.log("\n7. Atualizando id 2 (novo nome)...");
        const atualizado = atualizar(2, { nome: "Feijão Premium" });
        console.log("Produto atualizado:", atualizado);
    } catch (err) {
        console.log("Erro:", err.message);
    }

    // Atualização válida (apenas preço)
    try {
        console.log("\n8. Atualizando id 3 (novo preço)...");
        const atualizado = atualizar(3, { preco: 7.5 });
        console.log("Produto atualizado:", atualizado);
    } catch (err) {
        console.log("Erro:", err.message);
    }

    // Atualização sem nenhum campo
    try {
        console.log("\n9. Tentando atualizar sem nome nem preço...");
        atualizar(1, {});
    } catch (err) {
        console.log("Erro capturado:", err.message);
    }

    // Atualização de id inexistente
    try {
        console.log("\n10. Tentando atualizar id 99...");
        atualizar(99, { nome: "Teste" });
    } catch (err) {
        console.log("Erro capturado:", err.message);
    }

    // Deletar id existente
    try {
        console.log("\n11. Deletando id 1...");
        const removido = deletar(1);
        console.log("Removido:", removido);
        console.log("Lista após remoção:", listar());
    } catch (err) {
        console.log("Erro:", err.message);
    }

    // Deletar id inexistente
    try {
        console.log("\n12. Tentando deletar id 99...");
        deletar(99);
    } catch (err) {
        console.log("Erro capturado:", err.message);
    }

    // Deletar com id inválido 
    try {
        console.log("\n13. Tentando deletar com id 'abc'...");
        deletar("abc");
    } catch (err) {
        console.log("Erro capturado:", err.message);
    }
}

main();
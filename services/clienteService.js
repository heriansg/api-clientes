// Array que simula um banco de dados (memória)
const clientes = [];

/*
FUNÇÃO DE VALIDAÇÃO
Tudo que for regra de negócio fica aqui.
Isso é importante porque:
- Evita código repetido
- Facilita manutenção
*/
function validarCliente(cliente, isUpdate = false) {

    // CPF obrigatório e mínimo 9 caracteres
    if (!cliente.cpfCnpj || cliente.cpfCnpj.length < 9) {
        throw new Error("CPF/CNPJ inválido");
    }

    // Verifica duplicidade (somente no cadastro)
    if (!isUpdate) {
        const existe = clientes.find(c => c.cpfCnpj === cliente.cpfCnpj);
        if (existe) {
            throw new Error("CPF/CNPJ já cadastrado");
        }
    }

    // Tipo pessoa deve ser F ou J
    if (!["F", "J"].includes(cliente.tipoPessoa)) {
        throw new Error("Tipo de pessoa inválido");
    }

    // Nome com regex (aceita letras, números e acentos)
    const nomeRegex = /^[A-Za-zÀ-ÿ0-9 ]+$/;
    if (!cliente.nome || !nomeRegex.test(cliente.nome)) {
        throw new Error("Nome inválido");
    }

    // Validação simples de email
    if (
        !cliente.email ||
        cliente.email.split("@").length !== 2 ||
        !cliente.email.includes(".")
    ) {
        throw new Error("Email inválido");
    }

    // Data opcional, mas não pode ser inválida ou futura
    if (cliente.dataNascimento) {
        const data = new Date(cliente.dataNascimento);
        const hoje = new Date();

        if (isNaN(data) || data > hoje) {
            throw new Error("Data de nascimento inválida");
        }
    }
}


//  CRUD COMPLETO
//  CREATE
function adicionar(cliente) {
    validarCliente(cliente);
    clientes.push(cliente);
    return cliente;
}

// READ (LISTAR)
function listar() {
    // Ordena pelo nome (regra comum em prova)
    return clientes.sort((a, b) => a.nome.localeCompare(b.nome));
}

// READ (BUSCAR)
function buscarPorCpfCnpj(cpfCnpj) {

    if (!cpfCnpj || cpfCnpj.length < 9) {
        throw new Error("CPF/CNPJ inválido");
    }

    const cliente = clientes.find(c => c.cpfCnpj === cpfCnpj);

    if (!cliente) {
        throw new Error("Cliente não encontrado");
    }

    return cliente;
}


// UPDATE (NOVIDADE PRA PROVA)
function atualizar(cpfCnpj, novosDados) {

    // Procura o cliente
    const cliente = clientes.find(c => c.cpfCnpj === cpfCnpj);

    if (!cliente) {
        throw new Error("Cliente não encontrado");
    }

    // Junta dados antigos + novos
    const clienteAtualizado = { ...cliente, ...novosDados };

    // Valida novamente
    validarCliente(clienteAtualizado, true);

    // Atualiza no array
    Object.assign(cliente, clienteAtualizado);

    return cliente;
}

// DELETE (NOVIDADE PRA PROVA)
function remover(cpfCnpj) {

    const index = clientes.findIndex(c => c.cpfCnpj === cpfCnpj);

    if (index === -1) {
        throw new Error("Cliente não encontrado");
    }

    clientes.splice(index, 1);

    return { mensagem: "Cliente removido com sucesso" };
}
// Remove pelo índice do array.

// Exporta tudo
module.exports = {
    adicionar,
    listar,
    buscarPorCpfCnpj,
    atualizar,
    remover
};
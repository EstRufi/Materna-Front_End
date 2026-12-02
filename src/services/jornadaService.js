import { requisicaoApi } from "./api";

export async function listarJornada() {
    const resposta = await requisicaoApi('jornada/instituicao/me', {}, true)

    if (!resposta || !resposta.status) {
        return []
    }
console.log('JORNADAS CADASTRADAS:', await listarJornada())
    return resposta.response?.jornada ?? []
}

export async function cadastrarJornada(dados) {
    return await requisicaoApi('jornada', {
        method: 'POST',
        body: JSON.stringify(dados)
    }, true)
}

export async function atualizarStatusJornada(id, isAtivo) {
    return await requisicaoApi(`jornada/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({
            is_ativo: isAtivo
        })
    }, true)
}

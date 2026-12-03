async function buscarCep(cepDigitado) {
  const cepLimpo = cepDigitado.replace(/\D/g, "");

  if (cepLimpo.length !== 8) {
    return null;
  }

  const resposta = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
  if (!resposta.ok) {
    throw new Error("Falha ao consultar o serviço de CEP.");
  }

  const dados = await resposta.json();
  if (dados.erro) {
    throw new Error("CEP não encontrado.");
  }

  return {
    cep: dados.cep,
    logradouro: dados.logradouro || "",
    endereco: dados.logradouro || "",
    bairro: dados.bairro || "",
    cidade: dados.localidade || "",
    estado: dados.uf || "",
    complemento: dados.complemento || "",
    unidade: dados.unidade || "",
    ibge: dados.ibge || "",
    ddd: dados.ddd || "",
  };
}

async function preencherEnderecoPorCep() {
  const cepLimpo = inputCep.value.replace(/\D/g, "");
  if (cepLimpo.length !== 8) {
    return;
  }

  limparMensagens();
  inputEndereco.disabled = true;
  inputBairro.disabled = true;

  try {
    const infoCep = await buscarCep(cepLimpo);
    if (infoCep) {
      if (infoCep.endereco) {
        inputEndereco.value = infoCep.endereco;
      }
      if (infoCep.bairro) {
        inputBairro.value = infoCep.bairro;
      }
      inputNumero.focus();
    }
  } catch (err) {
    exibirErro(err.message || "Não foi possível buscar o CEP informado.");
  } finally {
    inputEndereco.disabled = false;
    inputBairro.disabled = false;
  }
}

inputCep.addEventListener("blur", preencherEnderecoPorCep);
inputCep.addEventListener("input", () => {
  const cepLimpo = inputCep.value.replace(/\D/g, "");
  if (cepLimpo.length === 8) {
    preencherEnderecoPorCep();
  }
});

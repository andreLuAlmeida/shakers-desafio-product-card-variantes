# shakers-desafio-product-card-variantes

Implementação de um **Product Card com seleção de variantes** utilizando **JavaScript puro e Liquid**, permitindo que o usuário selecione opções de produto (Cor e Tamanho) e adicione a variante correta ao carrinho usando a API do Shopify.

---

## Lógica de variantes

Cada produto no Shopify pode possuir múltiplas variantes.  
Neste projeto, cada variante é definida por duas opções:

- Cor (option1)
- Tamanho (option2)

O objetivo é identificar qual variante corresponde à combinação escolhida pelo usuário.

O fluxo é:

1. O usuário seleciona uma **cor**
2. O usuário seleciona um **tamanho**
3. O JavaScript busca a variante correspondente
4. O preço é atualizado
5. O botão de adicionar ao carrinho é habilitado

Se a combinação não existir, o botão permanece desabilitado.

---

## Como funciona a busca da variante via JavaScript

As variantes do produto são passadas do Liquid para o JavaScript através de um JSON:

```liquid
<script type="application/json" class="product-variants">
  {{ product.variants | json }}
</script>
```
No JavaScript esse JSON é convertido para objeto:
```
const variants = JSON.parse(variantsData.textContent);
```
Quando o usuário seleciona Cor e Tamanho, a função abaixo busca a variante correta:
```
const variant = variants.find(function (item) {
  return item.option1 === selectedOption1 && item.option2 === selectedOption2;
});
```
Se a variante existir:
1. O id da variante é armazenado
1. O preço é atualizado
2. O botão de compra é ativado
---
## Integração com /cart/add.js

Quando o usuário clica em Adicionar ao Carrinho, é feita uma requisição para a API do Shopify.

Endpoint utilizado:
```
/cart/add.js
```

Exemplo de requisição:
```
const res = await fetch(window.Shopify.routes.root + 'cart/add.js', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    items: [{
      id: selectedVariantId,
      quantity: 1
    }]
  })
});
```
O selectedVariantId corresponde à variante escolhida pelo usuário.

Se a requisição for bem sucedida, o produto é adicionado ao carrinho.

---
## Como testar o projeto

Clonar o repositório
```
git clone <repo>
```
Conectar à loja
```
shopify login --store sua-loja.myshopify.com
```
Rodar o tema localmente
```
shopify theme dev
```
Acessar a página do produto

Selecionar Cor e Tamanho e clicar em Adicionar ao Carrinho.

---
### Link do Pull Request
https://github.com/andreLuAlmeida/shakers-desafio-product-card-variantes/pull/1
### Link do vídeo
https://youtu.be/QYn6b_dRp3Y

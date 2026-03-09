document.addEventListener('DOMContentLoaded', function () {
    const card = document.querySelector('.product-card-custom');
    const buttons = card.querySelectorAll('.option-button');
    const price = card.querySelector('.product-card-custom__price');
    const addButton = card.querySelector('.add-to-cart-button');
    const variantsData = card.querySelector('.product-variants');

    if (!price || !addButton || !variantsData){
        return;
    }

    const variants = JSON.parse(variantsData.textContent);

    let selectedOption1=null;
    let selectedOption2 =null;
    let selectedVariantId = null;

    function formatPrice(value) {
        return '$'+(value/100).toFixed(2);
    }

    function updateButtons(button) {
        const optionName = button.dataset.optionName;
        const sameGroup = card.querySelectorAll(
            `.option-button[data-option-name="${optionName}"]`
        );

        sameGroup.forEach(function (item) {
            item.classList.remove('is-active');
        });

        button.classList.add('is-active');
    }

    function updateVariant() {
        const variant = variants.find(function (item) {
            return item.option1 === selectedOption1 && item.option2 === selectedOption2;
        });

        if (!variant) {
            selectedVariantId = null;
            card.dataset.variantId = '';
            addButton.disabled = true;
            return;
        }

        selectedVariantId = variant.id;
        card.dataset.variantId = variant.id;
        price.textContent = formatPrice(variant.price);
        addButton.disabled = false;
    }

    buttons.forEach(function (button) {
        button.addEventListener('click', function () {
        const optionName = button.dataset.optionName;
        const optionValue = button.dataset.optionValue;

        if (optionName === 'option1') {
            selectedOption1 = optionValue;
        }

        if (optionName === 'option2') {
            selectedOption2 = optionValue;
        }

        updateButtons(button);
        updateVariant();
        });
    });

    //Observação minha para a apresentação - se lembrar
    addButton.addEventListener('click', async function () {
        if (!selectedVariantId) {
            alert('Selecione Cor e Tamanho.');
            return;
        }
        try {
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
            const json = await res.json();
            console.log('Produto adicionado:', json);
            alert('Produto adicionado ao carrinho!');
        } catch (error) {
            console.error(error);
            alert('Não foi possível adicionar ao carrinho.');
        }
    });
});
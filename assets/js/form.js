function inviar() {
    // Fundo escuro
    const overlay = document.createElement('div');
    overlay.style.position = 'fixed';
    overlay.style.top = '0';
    overlay.style.left = '0';
    overlay.style.width = '100%';
    overlay.style.height = '100%';
    overlay.style.background = 'rgba(0,0,0,0.6)';
    overlay.style.zIndex = '999';

    // Formulário
    const formulario = document.createElement('div');
    formulario.innerHTML = `
    <div class="modal-overlay">
        <form id="cadastra">
            <h3>Vamos construir seu futuro</h3>

            <label>Name:</label>
            <input type="text" id="name" name="name">

            <label>Email:</label>
            <input type="email" id="email" name="email">

            <label>Service Needed:</label>
            <select id="service" name="service">
                <option value="web-development">Web Development</option>
                <option value="app-development">App Development</option>
                <option value="seo">SEO</option>
                <option value="digital-marketing">Digital Marketing</option>
            </select>

            <button type="submit">Enviar</button>
            <button type="button" id="fechar">Fechar</button>
        </form>
        </div>
    `;

    formulario.style.position = 'fixed';
    formulario.style.top = '50%';
    formulario.style.left = '50%';
    formulario.style.transform = 'translate(-50%, -50%)';
    formulario.style.backgroundColor = '#fff';
    formulario.style.padding = '25px';
    formulario.style.borderRadius = '10px';
    formulario.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)';
    formulario.style.zIndex = '1000'

    document.body.appendChild(overlay);
    document.body.appendChild(formulario);

    // Fechar ao clicar no botão ou fora
    overlay.addEventListener('click', () => {
        overlay.remove();
        formulario.remove();
    });

    formulario.querySelector('#fechar').addEventListener('click', () => {
        overlay.remove();
        formulario.remove();
    });


    document.getElementById('cadastra').addEventListener('submit', async function(e){
        e.preventDefault();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const service = document.getElementById('service').value;

        if (!name || !email || !service) {
        alert("Por favor, preencha todos os campos.");
        return;
    }

    const numberZap = "5511999999999"; 
    const menssager = `
    Ola, meu nome é ${name},
    e eu gostaria de solicitar o serviço de ${service},
    meu email para contato é ${email}
    `
    const URL = `https://api.whatsapp.com/send?phone=${numberZap}&text=${encodeURIComponent(menssager)}`;
    window.open(URL, '_blank').focus();
    
    });
}

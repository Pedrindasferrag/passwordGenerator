function getChartTypes(){
    const upperCase =  document.querySelector('#include_uppercase').checked;
    const lowerCase =  document.querySelector('#include_lowercase').checked;
    const numbers =  document.querySelector('#include_numbers').checked;
    const special =  document.querySelector('#include_special_character').checked;

    const charType =  [];
    if(upperCase){
        charType.push('ABCDEFGHIJKLMNOPQRSTUVXWYZ');
    }
    if(lowerCase){
        charType.push('abdefghijklmnopqrstuvxwyz');
    }
    if(numbers){
        charType.push('0123456789');
    }
    if(special){
        charType.push('!@#$%^*()_-+,.=[]{}\\/?<>:;\'~^`');
    }

    return charType;
};

function message(text, background){
Toastify({
            text: text,
            duration: 3000,
            style:{
                background: status === 'success' ? '#8B5CF6' : '#dc2626',
                boxShadow: 'none'
            }
        }).showToast();
};

function getPasswordSize(){
    const size = document.querySelector('#size').value;

    if(isNaN(size) || size <4 || size > 16){
        message('O tamanho da senha é invalido, por favor colocar um numero entre 4 e 16', 'warning');
    };

    return size;
};

function gereratePassword(size, charType){
    let gereratedPassword = '';

    while(gereratedPassword.length < size){

        gereratedPassword += randomCharType(charType);
    };

    return gereratedPassword;
};

function randomCharType(charType){
    const randomIndex = Math.floor(Math.random() * charType.length);

    return charType[randomIndex][Math.floor(Math.random() * charType[randomIndex].length)];
};

document.querySelector('#generate').addEventListener('click', ()=>{
   const size = getPasswordSize();
   const charType = getChartTypes();

   if(!charType.length){
    message('Selecione ao menos uma opção!', 'warning');
        return;
    };
   if(!size){
        return;
   }

   const gereratedPassword = gereratePassword(size, charType);
   document.querySelector('#password_container').classList.add('show');
   document.querySelector('#password').textContent = gereratedPassword;
});

document.querySelector('#copy').addEventListener('click' , () =>{
    navigator.clipboard.writeText(document.querySelector('#password').textContent);
    message('Senha copiada com sucesso!', 'success')
});
const qrText = document.getElementById('qr-text');
const sizeSelector = document.getElementById('sizes');
const generateBtn = document.getElementById('generateBtn');
const downloadQRCodeButton = document.getElementById('downloadBtn');
const qrContainer = document.querySelector('.qr-body');

let selectedSize = sizeSelector.value;
generateBtn.addEventListener('click',(e)=>{
    e.preventDefault();
    handleInputValidation();
});

sizeSelector.addEventListener('change',(e)=>{
    selectedSize = e.target.value;
    handleInputValidation();
});

downloadQRCodeButton.addEventListener('click', ()=>{
    let qrImageElement = document.querySelector('.qr-body img');

    if(qrImageElement !== null){
        let imgAtrr = qrImageElement?.getAttribute('src');
        downloadQRCodeButton.setAttribute("href", imgAtrr);
    }
    else{
        downloadQRCodeButton.setAttribute("href", `${document.querySelector('canvas').toDataURL()}`);
    }
});

function handleInputValidation(){
 
    qrText.value.length > 0 ? generateQRCode() : alert("Enter the text or URL to generate your QR code");;
}
function generateQRCode(){
    qrContainer.innerHTML = "";
    new QRCode(qrContainer, {
        text:qrText.value,
        height:selectedSize,
        width:selectedSize,
        colorLight:"#fff",
        colorDark:"#000",
    });
}

document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('form');
    const binaryInput = document.getElementById('binary-message');
    const textInput = document.getElementById('text-message');
    const decodeBtn = document.getElementById('decode-btn');
    const encodeBtn = document.getElementById('encode-btn');
    const decodedMessage = document.getElementById('decoded-message');
    const encodedMessage = document.getElementById('encoded-message');
    const asciiLink = document.querySelector('form a');

    // Funkcija za validaciju binarnog unosa
    function isValidBinary(binaryString) {
        const cleanBinary = binaryString.replace(/\s+/g, '');
        return /^[01]+$/.test(cleanBinary);
    }

    // Funkcija za dekodiranje binarne poruke u tekst
    function decodeBinary(binaryString) {
        const cleanBinary = binaryString.replace(/\s+/g, '');
        
        if (cleanBinary.length % 8 !== 0) {
            throw new Error('Binarna poruka mora biti djeljiva s 8 (cijeli bajtovi)');
        }

        let result = '';
        
        for (let i = 0; i < cleanBinary.length; i += 8) {
            const byte = cleanBinary.substr(i, 8);
            const decimal = parseInt(byte, 2);
            const character = String.fromCharCode(decimal);
            result += character;
        }
        
        return result;
    }

    // Funkcija za encodiranje teksta u binarnu poruku
    function encodeText(textString) {
        let result = '';
        
        for (let i = 0; i < textString.length; i++) {
            const character = textString[i];
            const charCode = character.charCodeAt(0);
            
            // Pretvara ASCII kod u binarni string i dodaje vodeće nule da bi imao 8 bitova
            const binary = charCode.toString(2).padStart(8, '0');
            
            result += binary + (i < textString.length - 1 ? ' ' : '');
        }
        
        return result;
    }

    // Funkcije za prikaz grešaka
    function showDecodeError(message) {
        decodedMessage.textContent = `Greška: ${message}`;
        decodedMessage.style.color = '#FD3535';
        decodedMessage.style.fontWeight = 'bold';
    }

    function showEncodeError(message) {
        encodedMessage.textContent = `Greška: ${message}`;
        encodedMessage.style.color = '#FD3535';
        encodedMessage.style.fontWeight = 'bold';
    }

    // Funkcije za prikaz rezultata
    function showDecodedMessage(message) {
        decodedMessage.textContent = `Dekodirana poruka: ${message}`;
        decodedMessage.style.color = '#5CA641';
        decodedMessage.style.fontWeight = 'bold';
    }

    function showEncodedMessage(message) {
        encodedMessage.textContent = `Binarni kod: ${message}`;
        encodedMessage.style.color = '#5CA641';
        encodedMessage.style.fontWeight = 'bold';
    }

    // Funkcije za resetiranje prikaza
    function resetDecodeMessage() {
        decodedMessage.textContent = '';
        decodedMessage.style.color = '';
        decodedMessage.style.fontWeight = '';
    }

    function resetEncodeMessage() {
        encodedMessage.textContent = '';
        encodedMessage.style.color = '';
        encodedMessage.style.fontWeight = '';
    }

    // Funkcija za dekodiranje
    function handleDecode() {
        const binaryValue = binaryInput.value.trim();
        resetDecodeMessage();
        
        if (!binaryValue) {
            showDecodeError('Molimo unesite binarnu poruku');
            return;
        }
        
        if (!isValidBinary(binaryValue)) {
            showDecodeError('Binarna poruka može sadržavati samo 0, 1 i razmake');
            return;
        }
        
        try {
            const decoded = decodeBinary(binaryValue);
            showDecodedMessage(decoded);
        } catch (error) {
            showDecodeError(error.message);
        }
    }

    // Funkcija za encodiranje
    function handleEncode() {
        const textValue = textInput.value.trim();
        resetEncodeMessage();
        
        if (!textValue) {
            showEncodeError('Molimo unesite tekst za pretvorbu');
            return;
        }
        
        try {
            const encoded = encodeText(textValue);
            showEncodedMessage(encoded);
        } catch (error) {
            showEncodeError('Došlo je do greške prilikom pretvorbe');
        }
    }

    // Event listeneri za gumbe
    decodeBtn.addEventListener('click', handleDecode);
    encodeBtn.addEventListener('click', handleEncode);

    // Event listeneri za Enter tipku
    binaryInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            handleDecode();
        }
    });

    textInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            handleEncode();
        }
    });

    // Event listeneri za resetiranje prikaza prilikom unosa
    binaryInput.addEventListener('input', resetDecodeMessage);
    textInput.addEventListener('input', resetEncodeMessage);

    // Dodatne funkcionalnosti
    asciiLink.addEventListener('click', function(event) {
        console.log('Korisnik je kliknuo na ASCII vezu za više informacija');
    });

    // Fokusiranje na prvi input polje
    binaryInput.focus();

    // Rotirajući placeholder tekstovi
    const binaryPlaceholders = [
        "Unesite binarnu poruku ovdje",
        "Npr: 01001000 01100101 01101100 01101100 01101111",
        "Svaki znak = 8 bita (01000001 = 'A')"
    ];
    
    const textPlaceholders = [
        "Unesite tekst za pretvorbu u binarno",
        "Npr: Hello World",
        "Svaki znak će biti pretvoren u 8-bitni binarni kod"
    ];
    
    let binaryPlaceholderIndex = 0;
    let textPlaceholderIndex = 0;
    
    setInterval(() => {
        binaryInput.placeholder = binaryPlaceholders[binaryPlaceholderIndex];
        textInput.placeholder = textPlaceholders[textPlaceholderIndex];
        binaryPlaceholderIndex = (binaryPlaceholderIndex + 1) % binaryPlaceholders.length;
        textPlaceholderIndex = (textPlaceholderIndex + 1) % textPlaceholders.length;
    }, 3000);

    // Opcionalno: Kopiranje rezultata klikom
    decodedMessage.addEventListener('click', function() {
        if (this.textContent && !this.textContent.startsWith('Greška')) {
            navigator.clipboard.writeText(this.textContent.replace('Dekodirana poruka: ', ''));
            const originalText = this.textContent;
            this.textContent = 'Kopirano u međuspremnik!';
            this.style.color = '#FFA500';
            setTimeout(() => {
                this.textContent = originalText;
                this.style.color = '#5CA641';
            }, 2000);
        }
    });

    encodedMessage.addEventListener('click', function() {
        if (this.textContent && !this.textContent.startsWith('Greška')) {
            navigator.clipboard.writeText(this.textContent.replace('Binarni kod: ', ''));
            const originalText = this.textContent;
            this.textContent = 'Kopirano u međuspremnik!';
            this.style.color = '#FFA500';
            setTimeout(() => {
                this.textContent = originalText;
                this.style.color = '#5CA641';
            }, 2000);
        }
    });
});
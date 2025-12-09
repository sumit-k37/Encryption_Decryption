function encryption1(inputValue,keyValue)
{
    var cipher = "";
    var alphabet = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789`~@!#$%^&*()_=|?<>,.:;'\"+-{[]}/\\ ";
    for(let i=0;i<inputValue.length;i++)
    {
        const c1 = inputValue.charAt(i);
        const index = alphabet.indexOf(c1);
        const c2 = alphabet.charAt( (index+keyValue) % 95);
        cipher += c2;
    }
    document.getElementById("answer").innerText = cipher;
}
function decryption1(inputValue, keyValue)
{
    var plaintext = "";
    var alphabet = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789`~@!#$%^&*()_=|?<>,.:;'\"+-{[]}/\\ ";
    for(let i=0;i<inputValue.length;i++)
    {
        const c1 = inputValue.charAt(i);
        const index = alphabet.indexOf(c1);
        const c2 = alphabet.charAt( (index-keyValue+95) %95);
        plaintext += c2;
    }
    document.getElementById("answer").innerHTML = plaintext;
}
function shuffle(str) {
    let array = str.split("");
    let n = array.length;
    let randomIndex;
  
    while (n) {
      randomIndex = Math.floor(Math.random() * n--);
      [array[n], array[randomIndex]] = [array[randomIndex], array[n]];
    }
  
    return array.join("");
  }
function encryption2(inputValue)
{
    var cipher = "";
    var alphabet1 = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789`~@!#$%^&*()_=|?<>,.:;'\"+-{[]}/\\ ";
    var alphabet = "abcdefghijklmnopqrstuvwxyz";
    const randomLettersString = shuffle(alphabet);

    document.getElementById("answer1").innerHTML = randomLettersString;
    

    for(let i=0;i<inputValue.length;i++)
    {
        const c1 = inputValue.charAt(i);
        const c2 = randomLettersString.charAt(i%26);
        const index = (alphabet1.indexOf(c1) + alphabet1.indexOf(c2)) % 95;
        cipher += alphabet1.charAt(index);
    }
    document.getElementById("answer").innerText = cipher;
    
}
function decryption2(inputValue,keyValue)
{
    var plaintext = "";
    var alphabet1 = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789`~@!#$%^&*()_=|?<>,.:;'\"+-{[]}/\\ ";


    for(let i=0;i<inputValue.length;i++)
    {
        const c1 = inputValue.charAt(i);
        const c2 = keyValue.charAt(i%26);
        const index = (alphabet1.indexOf(c1) - alphabet1.indexOf(c2) + 95)%95;
        plaintext += alphabet1.charAt(index);
    }
    document.getElementById("answer").innerHTML = plaintext;
}
function encryption3(inputValue, keyValue)
{
    var cipher = "";
    var alphabet = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789`~@!#$%^&*()_=|?<>,.:;'\"+-{[]}/\\ ";
    const kl = keyValue.length;

    for(let i=0;i<inputValue.length;i++)
    {
        const c1 = inputValue.charAt(i);
        const c2 = keyValue.charAt(i%kl);
        const index = (alphabet.indexOf(c1) + alphabet.indexOf(c2))%95;
        cipher += alphabet.charAt(index);
    }
    document.getElementById("answer").innerHTML = cipher;
}
function decryption3(inputValue, keyValue)
{
    var plaintext = "";
    var alphabet = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789`~@!#$%^&*()_=|?<>,.:;'\"+-{[]}/\\ ";
    const kl = keyValue.length;

    for(let i=0;i<inputValue.length;i++)
    {
        const c1 = inputValue.charAt(i);
        const c2 = keyValue.charAt(i%kl);
        const index = (alphabet.indexOf(c1) - alphabet.indexOf(c2) + 95)%95;
        plaintext += alphabet.charAt(index);
    }
    document.getElementById("answer").innerHTML = plaintext;
}
function encryption4(inputValue)
{
    var cipher = "";
    var alphabet = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789`~@!#$%^&*()_=|?<>,.:;'\"+-{[]}/\\ ";
    var pl = inputValue.length;

    const rnd = () => Math.floor(Math.random() * pl);
    let randomLetters = new Array(pl);
    for(let i=0;i<pl;i++)
        randomLetters[i] = String.fromCharCode('a'.charCodeAt(0) + rnd());
    const randomLettersString = randomLetters.join("");
    document.getElementById("answer1").innerHTML = randomLettersString;

    for(let i=0;i<pl;i++)
    {
        const c1 = inputValue.charAt(i);
        const c2 = randomLettersString.charAt(i%pl);
        const index = ( alphabet.indexOf(c1) + alphabet.indexOf(c2)) % 95;
        cipher += alphabet.charAt(index);
    }
    document.getElementById("answer").innerHTML = cipher;
}
function decryption4(inputValue, keyValue)
{
    var plaintext = "";
    var alphabet = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789`~@!#$%^&*()_=|?<>,.:;'\"+-{[]}/\\ ";

    for(let i=0;i<inputValue.length;i++)
    {
        const c1 = inputValue.charAt(i);
        const c2 = keyValue.charAt(i);
        const index = (alphabet.indexOf(c1) - alphabet.indexOf(c2) + 95)%95;
        plaintext += alphabet.charAt(index);
    }
    document.getElementById("answer").innerHTML = plaintext;
}
function encryption5(inputValue, keyValue) {
    inputValue = inputValue.toLowerCase();
    keyValue = keyValue.toLowerCase();
    inputValue.split(' ').join('');
    keyValue.split(' ').join('');
    let kl = keyValue.length;
    let i = 0,
        count = 0,
        count1 = 0,
        k = 0,
        j = 0;

    for (i = 0; i < kl; i++) {
        if (keyValue.charAt(i) === 'j') {
            count++;
        }
    }

    let Array1 = [];
    for(i=0;i<count;i++)
        Array1[i] = 0;
    for (i = 0; i < kl; i++) {
        if (keyValue.charAt(i) === 'j') {
            Array1[count1] = i;
            count1++;
        }
    }
    let Array2 = Array.from(keyValue);
    for (i = 0; i < Array1.length; i++) {
        Array2[Array1[i]] = 'i';
    }
    let keyValue1 = Array2.join('');

    let key = keyValue1 + "abcdefghiklmnopqrstuvwxyz";
    let length = key.length;
    let newKey = "";
    for (i = 0; i < length; i++) {
        let ch = key.charAt(i);
        if (newKey.indexOf(ch) === -1) newKey += ch;
    }

    let A = [];
    for (i = 0; i < 5; i++) {
        A[i] = [];
    }
    for(i=0;i<5;i++)
    {
        for(j=0;j<5;j++)
            A[i][j] = 'a';
    }

    count = 0;
    for (i = 0; i < 5; i++) {
        for (j = 0; j < 5; j++) {
            A[i][j] = newKey.charAt(count);
            count++;
        }
    }

    let pl = inputValue.length;
    let c1, c2;
    let newStr = "";
    i = 0;
    count=0;
 
    while (i < pl) {
        c1 = inputValue.charAt(i);
        if (i + 1 === pl) c2 = 'x';
        else c2 = inputValue.charAt(i + 1);
        if (c1 !== c2) {
            newStr += c1 + c2;
            i += 2;
        } else {
            newStr += c1 + 'x';
            i++;
        }
    }

    let length1 = newStr.length;
    let cipherText = "";
    let i1 = 0,
        i2 = 0,
        j1 = 0,
        j2 = 0;
    for (k = 0; k < length1; k += 2) {
        c1 = newStr.charAt(k);
        c2 = newStr.charAt(k + 1);
        for (i = 0; i < 5; i++) {
            for (j = 0; j < 5; j++) {
                if (c1 === A[i][j]) {
                    i1 = i;
                    j1 = j;
                }
                if (c2 === A[i][j]) {
                    i2 = i;
                    j2 = j;
                }
            }
        }
        if (i1 === i2) {
            cipherText += A[i1][(j1 + 1) % 5] + A[i2][(j2 + 1) % 5];
        } else if (j1 === j2) {
            cipherText += A[(i1 + 1) % 5][j1] + A[(i2 + 1) % 5][j2];
        } else {
            cipherText += A[i1][j2] + A[i2][j1];
        }
    }
    document.getElementById("answer").innerHTML = cipherText;
}
function decryption5(inputValue, keyValue) {
    inputValue = inputValue.toLowerCase();
    keyValue = keyValue.toLowerCase();
    inputValue.split(' ').join('');
    keyValue.split(' ').join('');
    let k = 0,
        i = 0,
        j = 0,
        i1 = 0,
        i2 = 0,
        j1 = 0,
        j2 = 0,
        count = 0,
        index = 0,
        count1 = 0;
    let c1, c2, ch = 'x';
    let cl = inputValue.length;
    let originalText = "";
    let kl = keyValue.length;
    for (i = 0; i < kl; i++) {
        if (keyValue.charAt(i) === 'j') {
            count++;
        }
    }
    let Array1 = [];
    for(i=0;i<count;i++)
        Array1[i] = 0;
    for (i = 0; i < kl; i++) {
        if (keyValue.charAt(i) === 'j') {
            Array1[count1] = i;
            count1++;
        }
    }
    let Array2 = Array.from(keyValue);
    for (i = 0; i < Array1.length; i++) {
        Array2[Array1[i]] = 'i';
    }
    let keyValue1 = Array2.join('');
    console.log(keyValue1);
    let key = keyValue1 + "abcdefghiklmnopqrstuvwxyz";
    let length = key.length;
    let newKey = "";
    for (i = 0; i < length; i++) {
        let ch = key.charAt(i);
        if (newKey.indexOf(ch) === -1) newKey += ch;
    }
    let A = [];
    for (i = 0; i < 5; i++) {
        A[i] = [];
    }
    for(i=0;i<5;i++)
    {
        for(j=0;j<5;j++)
            A[i][j] = 'a';
    }
    count = 0;
    for (i = 0; i < 5; i++) {
        for (j = 0; j < 5; j++) {
            A[i][j] = newKey.charAt(count);
            count++;
        }
    }
    for (k = 0; k < cl; k=k+2) {
        c1 = inputValue.charAt(k);
        c2 = inputValue.charAt(k + 1);
        for (i = 0; i < 5; i++) {
            for (j = 0; j < 5; j++) {
                if (c1 === A[i][j]) {
                    i1 = i;
                    j1 = j;
                }
                if (c2 === A[i][j]) {
                    i2 = i;
                    j2 = j;
                }
            }
        }
        if (i1 === i2) {
            originalText += A[i1][(j1 - 1+5) % 5] + A[i2][(j2 - 1+5) % 5];
        } if (j1 === j2) {
            originalText += A[(i1 - 1+5) % 5][j1] + A[(i2 - 1+5) % 5][j2];
        } if (i1!=i2 && j1!=j2) {
            originalText += A[i1][j2] + A[i2][j1];
        }
    }
    let ol = originalText.length;
    count=0;
    for (i = 1; i < ol - 1; i++) {
        if (originalText.charAt(i) === ch) {
            if (originalText.charAt(i - 1) === originalText.charAt(i + 1)) count++;
        }
    }
    let B = [];
    for(i=0;i<count;i++)
        B[i] = 0;
    for (i = 1; i < ol - 1; i++) {
        if (originalText.charAt(i) === ch) {
            if (originalText.charAt(i - 1) === originalText.charAt(i + 1)) {
                B[index] = i;
                index++;
            }
        }
    }
    k = 0;
    for (i = 0; i < B.length; i++) {
        originalText = originalText.slice(0, B[i] - k) + originalText.slice(B[i] - k + 1);
        k++;
    }
    let size = originalText.length;
    if (originalText.charAt(size - 1) === ch) originalText = originalText.slice(0, size - 1);

    document.getElementById("answer").innerHTML = originalText;
    
}

function generateRandomPermutation(n) {
    const digits = [];
    for (let i = 1; i <= n; i++) {
      digits.push(i);
    }
    const permutation = [];
    while (digits.length > 0) {
      const randomIndex = Math.floor(Math.random() * digits.length);
      permutation.push(digits.splice(randomIndex, 1)[0]);
    }
    return permutation.join('');
}

function encryption6(inputValue, keyValue) {
    var result = generateRandomPermutation(keyValue);
    document.getElementById("answer1").innerHTML = result;
    let pl = inputValue.length;
    let length = result.length;
    let c = length;
    let r = Math.floor(pl / length) + (pl % length == 0 ? 0 : 1);
    let i=0,j=0,count=0;
    let A = [];
    for (i = 0; i < r; i++) {
        A[i] = [];
    }
    for(i=0;i<r;i++)
    {
        for(j=0;j<c;j++)
            A[i][j] = 'a';
    }
    
    for (i = 0; i < r; i++) {
        for (j = 0; j < c; j++) {
            if (count < pl) {
                A[i][j] = inputValue.charAt(count);
                count++;
            } else {
                A[i][j] = 'x';
            }
        }
    }
    let cipherText = "";
    for (i = 0; i < c; i++) {
        let c1 = result.charAt(i);
        let c2 = parseInt(c1);
        for (j = 0; j < r; j++) {
            cipherText += A[j][c2 - 1];
        }
    }
    document.getElementById("answer").innerHTML = cipherText;
}
function decryption6(inputValue, keyValue)
{
    let cl = inputValue.length;
    let kl = keyValue.length;
    let r = cl/kl;
    let c = kl;
    let i=0;j=0;count=0;
    let A = []
    for(i=0;i<r;i++)
    {
        A[i] = [];
    }
    for(i=0;i<r;i++)
    {
        for(j=0;j<c;j++)
            A[i][j] = 'a';
    }
    for(i=0;i<c;i++)
    {
        let c1 = keyValue.charAt(i);
        let c2 = parseInt(c1);
        for(j=0;j<r;j++)
        {
            A[j][c2-1] = inputValue.charAt(count);
            count++;
        }
    }
    let result="";
    for(i=0;i<r;i++)
    {
        for(j=0;j<c;j++)
            result += A[i][j];
    }
    
    let rl = result.length;
    count=0;
    let AB = [];
    for(i=0;i<kl-1;i++)
        AB[i] = [];
    for(i=rl-1;i>rl-kl;i--)
    {
        if(result.charAt(i) == 'x')
        {
            AB[count] = i;
            count++;
        }
        else
        break;
    }
    for(i=0;i<count;i++)
        result = result.slice(0,AB[i]);
    document.getElementById("answer").innerHTML = result;
}
function encryption7(text, key) {
    // create the matrix to cipher plain text
    // key = rows , text.length = columns
    let rail = new Array(key).fill().map(() => new Array(text.length).fill('\n'));
   
    // filling the rail matrix to distinguish filled
    // spaces from blank ones
    let dir_down = false;
    let row = 0, col = 0;
   
    for (let i = 0; i < text.length; i++) {
      // check the direction of flow
      // reverse the direction if we've just
      // filled the top or bottom rail
      if (row == 0 || row == key - 1) dir_down = !dir_down;
   
      // fill the corresponding alphabet
      rail[row][col++] = text[i];
   
      // find the next row using direction flag
      dir_down ? row++ : row--;
    }
   
    // now we can construct the cipher using the rail matrix
    let result = '';
    for (let i = 0; i < key; i++)
      for (let j = 0; j < text.length; j++)
        if (rail[i][j] != '\n') result += rail[i][j];
   
    document.getElementById("answer").innerHTML = result;
  }
  function decryption7(cipher, key) {
    // create the matrix to cipher plain text
    // key = rows , text.length = columns
    let rail = new Array(key).fill().map(() => new Array(cipher.length).fill('\n'));
   
    // filling the rail matrix to mark the places with '*'
    let dir_down = false;
    let row = 0, col = 0;
   
    for (let i = 0; i < cipher.length; i++) {
      // check the direction of flow
      if (row == 0) dir_down = true;
      if (row == key - 1) dir_down = false;
   
      // place the marker
      rail[row][col++] = '*';
   
      // find the next row using direction flag
      dir_down ? row++ : row--;
    }
   
    // now we can construct the rail matrix by filling the marked places with cipher text
    let index = 0;
    for (let i = 0; i < key; i++)
      for (let j = 0; j < cipher.length; j++)
        if (rail[i][j] == '*' && index < cipher.length) rail[i][j] = cipher[index++];
   
    // now read the matrix in zig-zag manner to construct the resultant text
    let result = '';
    row = 0, col = 0;
    for (let i = 0; i < cipher.length; i++) {
      // check the direction of flow
      if (row == 0) dir_down = true;
      if (row == key - 1) dir_down = false;
   
      // place the marker
      if (rail[row][col] != '*') result += rail[row][col++];
   
      // find the next row using direction flag
      dir_down ? row++ : row--;
    }
   
    document.getElementById("answer").innerHTML = result;
  }
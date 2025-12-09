var operationSelect, input, button, algorithmSelect, key, label;
document.addEventListener("DOMContentLoaded",
    function() {



        operationSelect = document.getElementById("operation");
        input = document.getElementById("input");
        button = document.getElementById("button");
        algorithmSelect = document.getElementById("algorithm");
        key = document.getElementById("key");
        label = document.getElementById("key-label");

        operationSelect.addEventListener("change",
            function() {
                input.value = "";
                key.value = "";
                if (operationSelect.value === "encryption") {
                    input.placeholder = "Enter plaintext";
                    button.value = "Get ciphertext";
                    document.getElementById("message").innerHTML = "Your encrypted text is:";
                    if (algorithmSelect.value === "1" || algorithmSelect.value === "3") {
                        label.style.display = "none";
                        key.style.display = "none";
                    } else if (algorithmSelect.value === "5" && operationSelect.value === "encryption") {
                        key.type = "number";
                        key.placeholder = "Enter key as number";
                    }
                } else if (operationSelect.value === "decryption") {
                    input.placeholder = "Enter ciphertext";
                    button.value = "Get plaintext";
                    document.getElementById("message").innerHTML = "Your decrypted text is:";
                    if (algorithmSelect.value === "1" || algorithmSelect.value === "3") {
                        label.style.display = "block";
                        key.style.display = "block";
                    }
                    if (algorithmSelect.value === "5")
                        key.type = "text";
                }

            }
        );


        algorithmSelect.addEventListener("change",
            function() {
                input.value = "";
                key.value = "";
                if (algorithmSelect.value === "0" || algorithmSelect.value === "6") {
                    key.type = "number";
                    key.placeholder = "Enter key as number";
                } else if (algorithmSelect.value === "5" && operationSelect.value === "encryption") {
                    key.type = "number";
                    key.placeholder = "Enter key as number";
                } else if (algorithmSelect.value === "5" && operationSelect.value === "decryption") {
                    key.type = "text";
                    key.placeholder = "Enter key";
                } else {
                    key.type = "text";
                    key.placeholder = "Enter key as text";
                    label.style.display = "block";
                    key.style.display = "block";
                }
                if ((algorithmSelect.value === "1" || algorithmSelect.value === "3") && operationSelect.value === "encryption") {
                    label.style.display = "none";
                    key.style.display = "none";
                } else {
                    label.style.display = "block";
                    key.style.display = "block";
                }

            }
        );
    }
);



var modal = document.querySelector('.modal');
var modal1 = document.querySelector('.modal1');
var modal2 = document.querySelector('.modal2');
var success = document.getElementById("subodh")


function openModal() {
    var inputField = document.querySelector('input[type="text"]');
    var inputValue = inputField.value;
    var key = document.getElementById("key");



    if (algorithmSelect.value === "0" && operationSelect.value === "encryption") {
        if (keyValue === null) {
            modal1.style.opacity = '1';
            modal1.style.display = "flex";
            document.getElementById("project").innerHTML = "Please give key!";
        } else {
            modal.style.opacity = '1';
            modal.style.display = "flex";
            var keyValue = parseInt(key.value);
            encryption1(inputValue, keyValue);
            success.style.display = "none";
        }
    }
    if (algorithmSelect.value === "0" && operationSelect.value === "decryption") {
        if (keyValue === null) {
            modal1.style.opacity = '1';
            modal1.style.display = "flex";
            document.getElementById("project").innerHTML = "Please give key!";
        } else {
            modal.style.opacity = '1';
            modal.style.display = "flex";
            var keyValue = parseInt(key.value);
            decryption1(inputValue, keyValue);
            success.style.display = "none";
        }
    }
    if (algorithmSelect.value === "1" && operationSelect.value === "encryption") {
        modal.style.opacity = '1';
        modal.style.display = "flex";
        encryption2(inputValue);
        success.style.display = "flex"

    }
    if (algorithmSelect.value === "1" && operationSelect.value === "decryption") {
        var keyValue = key.value;
        if (keyValue.length == 26 && validate1(keyValue) !== false) {
            modal.style.opacity = '1';
            modal.style.display = "flex";
            decryption2(inputValue, keyValue);
            success.style.display = "none";

        } else {
            modal1.style.opacity = '1';
            modal1.style.display = "flex";
            document.getElementById("project").innerHTML = "Invalid Key"
        }
    }
    if (algorithmSelect.value === "2" && operationSelect.value === "encryption") {
        if (keyValue === "") {
            modal1.style.opacity = '1';
            modal1.style.display = "flex";
            document.getElementById("project").innerHTML = "Please give key!";
        } else {
            modal.style.opacity = '1';
            modal.style.display = "flex";
            var keyValue = key.value;
            encryption3(inputValue, keyValue);
            success.style.display = "none";
        }
    }
    if (algorithmSelect.value === "2" && operationSelect.value === "decryption") {
        if (keyValue === "") {
            modal1.style.opacity = '1';
            modal1.style.display = "flex";
            document.getElementById("project").innerHTML = "Please give key!";
        } else {
            modal.style.opacity = '1';
            modal.style.display = "flex";
            var keyValue = key.value;
            decryption3(inputValue, keyValue);
            success.style.display = "none";
        }
    }
    if (algorithmSelect.value === "3" && operationSelect.value === "encryption") {
        modal.style.opacity = '1';
        modal.style.display = "flex";
        encryption4(inputValue);
        success.style.display = "block";
    }
    if (algorithmSelect.value === "3" && operationSelect.value === "decryption") {

        var keyValue = key.value;
        if (keyValue.length < inputValue.length) {
            modal1.style.opacity = '1';
            modal1.style.display = "flex";
            document.getElementById("project").innerHTML = "Invalid Key"
        } else {
            modal.style.opacity = '1';
            modal.style.display = "flex";
            decryption4(inputValue, keyValue);
            success.style.display = "none";
        }

    }
    if (algorithmSelect.value === "4" && operationSelect.value === "encryption") {
        var keyValue = key.value;
        if (validate2(inputValue) !== false && validate3(keyValue) !== false) {
            modal.style.opacity = '1';
            modal.style.display = "flex";
            encryption5(inputValue, keyValue);
            success.style.display = "none";
        } else {
            modal.style.opacity = '0';
            modal.style.display = "none";
            modal1.style.opacity = '1';
            modal1.style.display = "flex";
            document.getElementById("project").innerHTML = "Invalid ciphertext or key"
        }
    }
    if (algorithmSelect.value === "4" && operationSelect.value === "decryption") {
        var keyValue = key.value;
        if (validate2(inputValue) !== false && inputValue.length % 2 === 0 && validate3(keyValue) !== false) {
            modal.style.opacity = '1';
            modal.style.display = "flex";
            decryption5(inputValue, keyValue);
            success.style.display = "none";
        } else {
            modal1.style.opacity = '1';
            modal1.style.display = "flex";
            document.getElementById("project").innerHTML = "Invalid ciphertext or key";
        }
    }
    if (algorithmSelect.value === "5" && operationSelect.value === "encryption") {
        var keyValue = parseInt(key.value);
        if (keyValue === 3 || keyValue === 4 || keyValue === 5 || keyValue === 6 || keyValue === 7 || keyValue === 8 || keyValue === 9) {
            modal.style.opacity = '1';
            modal.style.display = "flex";
            encryption6(inputValue, keyValue);
            success.style.display = "block";
        } else {
            modal1.style.opacity = '1';
            modal1.style.display = "flex";
            document.getElementById("project").innerHTML = "Invalid Key"
        }
    }
    if (algorithmSelect.value === "5" && operationSelect.value === "decryption") {

        var keyValue = key.value;
        if (inputValue.length % keyValue.length === 0 && validate5(keyValue) === true && validate4(keyValue) !== false) {
            modal.style.opacity = '1';
            modal.style.display = "flex";
            decryption6(inputValue, keyValue);
            success.style.display = "none";
        } else {
            modal1.style.opacity = '1';
            modal1.style.display = "flex";
            document.getElementById("project").innerHTML = "Invalid ciphertext or key"
        }
    }
    if (algorithmSelect.value === "6" && operationSelect.value === "encryption") {
        let keyValue = parseInt(key.value);
        if (keyValue === 2 || keyValue === 3 || keyValue === 4 || keyValue === 5 || keyValue === 6 || keyValue === 7 || keyValue === 8 || keyValue === 9) {
            modal.style.opacity = '1';
            modal.style.display = "flex";
            encryption7(inputValue, keyValue);
            success.style.display = "none";
        } else {
            modal1.style.opacity = '1';
            modal1.style.display = "flex";
            document.getElementById("project").innerHTML = "Invalid Key";
        }

    }
    if (algorithmSelect.value === "6" && operationSelect.value === "decryption") {
        let keyValue = parseInt(key.value);
        if (keyValue === 2 || keyValue === 3 || keyValue === 4 || keyValue === 5 || keyValue === 6 || keyValue === 7 || keyValue === 8 || keyValue === 9) {
            modal.style.opacity = '1';
            modal.style.display = "flex";
            decryption7(inputValue, keyValue);
            success.style.display = "none";
        } else {
            modal1.style.opacity = '1';
            modal1.style.display = "flex";
            document.getElementById("project").innerHTML = "Invalid Key";
        }
    }



}

function closeModal() {
    modal.style.opacity = '0';
    modal.style.display = "none";
}

function closeModal1() {
    modal1.style.opacity = '0';
    modal1.style.display = "none";

}

function closeModal2() {
    modal2.style.opacity = '0';
    modal2.style.display = "none";

}
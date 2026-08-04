//1. Stampa i numeri da 1 a 10 usando un ciclo for.
/*for(numero = 1; numero <= 10; numero++) {
    console.log(numero)
}*/

//2. Stampa i numeri da 1 a 10 usando un ciclo while.
/*numero = 1;
while (numero <= 10) {
    console.log(numero);
    numero++;
}*/

//3. Chiedi un numero N all'utente. Stampa i numeri da 0 a N usando un ciclo for.

//Chiedo all'utente di inserire un numero qualsiasi.
/*let N = (prompt('Inserisci un numero'));

//Adesso creo una condizione for per creare numeri dallo 0 fino al numero deciso dall'utente.
for(i = 0; i <= N; i++) {
    console.log(i)
}*/

//4. Chiedi un numero N all'utente. Stampa i numeri da 0 a N usando un ciclo while.

//Chiedo all'utente di inserire un numero qualsiasi e dichiaro la variabile i.
/*let N = Number(prompt('Inserisci un numero qualsiasi'));
i = 0;
//Adesso creo una condizione do-while per creare numeri dallo 0 fino al numero deciso dall'utente.
do {
    console.log(i)
    i++;
} while(i <= N)*/

//5. Stampa la tabellina del 5.

//Imposto i numeri per la tabellina del 5.
/*let i = 1;

//Imposto la condizione do-while per inizializzare la tabellina del 5.
do {
    console.log(`5 x ${i} = ${5 * i}`);
    i++;
} while(i <= 10)*/

//6. Chiedi all'utente una parola e un numero N. Stampa quella parola N volte.

//Chiedo all'utente di inserire la parola e il numero.
/*let parola = prompt("Inserisci una parola:");
const numero = Number(prompt("Quante volte vuoi stamparla?"));

//Adesso imposto la condizione per poter ripetere quella parola un numero N di volte.
for (i = 0; i <= numero; i++) {
    console.log(parola);
}*/

//7. Chiedi un numero N all'utente. Calcola la somma di tutti i numeri da 1 a N e stampa il risultato.

//Chiedo il numero all'utente tramite prompt.
/*const numero = Number(prompt('Inserisci un numero'));
let somma = 0;
//Adesso inizializzo il ciclo per poter sommare i numeri da 1 a N, poi stampo il risultato.
for (let i = 1; i <= numero; i++) {
    somma += i;
}
console.log(somma);*/

//8. Chiedi all'utente di inserire il prezzo di un prodotto. Continua a chiedere prezzi e sommarli al totale finchè l'utente non inserisce "0" per terminare. Stampa il totale della spesa.
let totale = 0;
let prezzo = console.log(Number(prompt('Inserisci il prezzo del prodotto (premi 0 per terminare')));

do {
    prezzo = Number(prompt("Inserisci il prezzo di un prodotto (0 per terminare):"));

    if (prezzo !== 0) {
        totale += prezzo;
    }
} while (prezzo !== 0);
console.log("Il totale della spesa è: " + totale);

//9. L'utente ha 3 tentativi per indovinare la password. Stampa "Benvenuto" se riesce nei tentativi consentiti, altrimenti "Bloccato"

//10. Il computer pensa a un numero tra 1 e 100. L'utente indovina. Dopo ogni tentativo sbagliato, il computer dice "Troppo alto" o "Troppo basso" per aiutare l'utente.`
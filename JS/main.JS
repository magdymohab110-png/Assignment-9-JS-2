var quoteP = document.getElementById("quote-btn-p");
var quoteAuthor = document.getElementById("quote-btn-author");
var authorQuote = [`"Do not take life too seriously. You will not get out alive."` , `"You miss 100% of the shots you don't take."` , `"Resentment is like drinking poison and waiting for your enemies to die."` , `"It's not what happens to you, but how you react to it that matters."` , `"The best revenge is massive success."`];
var author =["--Elbert Hubbard","--Wayne Gretzy" , "--Nelson Mandela" , "--Epictetus" , "--Frank Sinatra"]
function changeQuote(){

    var index = Math.floor(Math.random()* author.length);
    //// its the random index that help us to do it like 1 - 5 - 0
    quoteP.innerHTML = authorQuote[index];
    quoteAuthor.innerHTML = author[index];
}



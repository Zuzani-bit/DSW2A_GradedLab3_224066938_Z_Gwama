
// Question 1

document.getElementById("Execute").onclick = function(){

    let user_sentence = document.getElementById("sentence").value;

    //let words = sentence.split(" ");
    //let cleanWords = [];
    /*
    for(let i = 0; i < words.length; i++){

        let word = words[i];

        word = word.replace(",", "");
        word = word.replace(".", "");
        word = word.replace(":", "");
        word = word.replace("*", "");
        word = word.replace("!", "");

        if(word !== ""){
            cleanWords.push(word);
        }
    }
    // only specified characters can be removed by the loop
    */
    user_sentence = user_sentence.replace(/[^a-zA-Z0-9\s]/g, "");

    let words = user_sentence.split(" ");

    let wordCount = words.length;

    document.getElementById("sent-count").value = wordCount;


    // loop to underline words
    for(let i = 0; i < words.length; i++)
    {
        let word = words[i];

        // create underlined word
        document.getElementById("words").innerHTML += "<u>" + word + "</u> ";
    }

}
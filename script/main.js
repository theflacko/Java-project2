//Reverse a String: Write a function that reverses a given string.
function reverse(word) {
    let text = word.split("").reverse().join("")
    return text;
}

reverse("VICTOR")

//Count Characters: Create a function that counts the number of characters in a string.

function count(word){
    let text = word.replace(/\s/g, '');  // remove all spaces
    let num = text.length;

    return num;
}


// Capitalize Words: Implement a function that capitalizes the first letter of each word in a sentence.
function capitalizeWords(sentence) {
    const words = sentence.split(" ");
    const capitalized = [];

    for (let i = 0; i < words.length; i++) {
        let word = words[i];
        if (word.length > 0) {
            let capitalizedWord = word.charAt(0).toUpperCase() + word.slice(1);
            capitalized.push(capitalizedWord);
        } else {
            capitalized.push(""); // handle multiple spaces
        }
    }

    return capitalized.join(" ");
}



//filter strings from an array and removes number that appears twice.
function filterArray(arr) {
	const num = []
	for(item of arr){
		if (typeof item === "number"){
			num.push(item)
        }
	}
}

function sumOfCubes(nums) {
	sum = 0
	for(item of nums){
		sum += item**3;
	}
	console.log(sum);
}
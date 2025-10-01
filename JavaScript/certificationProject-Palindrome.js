/*
	认证项目最初编写时用到的函数形式有回调函数, 箭头函数，普通函数，
	整理好思绪后，在函数声明上最终选用：箭头函数 const 函数名 = (参数) => {代码块} 的形式
	用到的基础知识有 if/else 语句，字符串，正则表达式，模板字符串，事件监听器：
	element.addEventListener("事件类型", 函数名)，基本的DOM操作，join()方法
*/
const textInput = document.getElementById("text-input");
const checkBtn = document.getElementById("check-btn");
const result = document.getElementById("result");
const resultStats = document.querySelector(".hidden");

const isPalindrome = () => {
	const inputValue = textInput.value;
	const str = inputValue.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
	const reverseValue = str.split('').reverse().join('');
	let resultText;
	
	if(inputValue === ""){
		alert("Please input a value");
	}
	
	if (str === reverseValue){
		resultText = `${textInput.value} is a palindrome`;
		resultStats.style.display = "block";
		result.innerHTML = resultText;
	} else {
		resultText = `${textInput.value} is not a palindrome`;
		resultStats.style.display = "block";
		result.innerHTML = resultText;
	}
	
}

checkBtn.addEventListener("click", isPalindrome);

/*
	回调函数方法附在下面：
	checkBtn.addEventListener("click", () => {
		const inputValue = textInput.value;
		const str = inputValue.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
		const reverseValue = str.split('').reverse().join('');
		let resultText;
		
		if(inputValue === ""){
			alert("Please input a value");
			return ;
		}
		
		if (str === reverseValue){
			resultText = `${textInput.value} is a palindrome`;
			resultStats.style.display = "block";
			result.innerHTML = resultText;
		} else {
			resultText = `${textInput.value} is not a palindrome`;
			resultStats.style.display = "block";
			result.innerHTML = resultText;
		}
	})
	
*/
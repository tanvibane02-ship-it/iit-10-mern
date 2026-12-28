// JS function with varible arguments
//  caller can send n number of args -- they are collected as array.
function test_function(...names) {
    console.log("args:", names.length, " -> ", names, "\n")
    const word = "India"
    if(names.includes(word))
        console.log("India is one of the arg")
}
test_function('Sunbeam', 'Infotech') // fn called with 2 args
test_function('Nilesh', 'JS', 'Node', 'React', 'India') // fn called with 5 args

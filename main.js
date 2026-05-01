function doubleArray(arr) {
    return arr.map(num => num * 2);
  }
  
  // примеры
  console.log(doubleArray([1, 2, 3])); // [2, 4, 6]
  console.log(doubleArray([4, 1, 1, 1, 4])); // [8, 2, 2, 2, 8]
  // task 1



  function removeEverySecond(arr) {
    return arr.filter((_, index) => index % 2 === 0);
  }
  
  // примеры
  console.log(removeEverySecond(['Привет', 'Пока', 'Снова привет']));
  // ['Привет', 'Снова привет']
  
  console.log(removeEverySecond([1,2,3,4,5,6,7,8,9,10]));
  // [1, 3, 5, 7, 9]

  // task 2


  function invertArray(arr) {
    return arr.map(num => -num);
  }
  
  // примеры
  console.log(invertArray([1, -2, 3, -4, 5]));
  // [-1, 2, -3, 4, -5]
  //task 3

  function firstElements(arr, n) {
    return arr.slice(0, n);
  }
  
  // примеры
  console.log(firstElements([0,1,2,3,5,8,13], 3)); // [0,1,2]
  console.log(firstElements([0,1,2,3,5,8,13], 5)); // [0,1,2,3,5]

  // task 4


  function divisibleByIndex(arr) {
    return arr.filter((num, index) => index !== 0 && num % index === 0);
  }
  
  // примеры
  console.log(divisibleByIndex([22, -6, 32, 82, 9, 25]));
  // [-6, 32, 25]
  // task 5

  function replaceStrings(arr) {
    return arr.map(item => typeof item === 'string' ? null : item);
  }
  
  // примеры
  console.log(replaceStrings([4, 6, 'Ivan', 5, 'Denis '])); 
  // [4, 6, null, 5, null]

  // task 6
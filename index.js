function parola(string) {
    let replaced = string.replace(/\W/g, "");
    let splitted = string.split('').reverse().join('');
    // console.log(splitted);
    if(string == splitted) {
        return true;
    }
    else {
        return false;
    }
}
console.log(parola("I topi non avevano nipoti"));



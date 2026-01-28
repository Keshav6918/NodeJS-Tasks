export default function getRandomNumber(): number{
    const num = Math.floor(Math.random()*1000)+1;
    return num;
}

const num = getRandomNumber();
console.log(num)


function vowelCount(line){
    let vCount = 0;
    let cCount = 0;
    const newLine = line.replace(/\s/g, '');

    for(let char of newLine.toLowerCase()){
        if (char >= 'a' && char <= 'z'){
            if(char == 'a'||char =='e'|| char == 'i'||char == 'o'||char == 'u'){
                vCount++;
            }
            else cCount++;
        }
    }
    return `Vowel Count: ${vCount} \n Constanant Count: ${cCount}`;

}
function BMICalculator(weight,feet,inches){
    let height = feet *12;
    height+=inches;
    calculation = (weight/(height**2))*703;
    return `BMI Caluclated with given information: ${calculation}`;
}
module.exports = {vowelCount,BMICalculator};
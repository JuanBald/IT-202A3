const express = require('express');
const multer = require('multer');
const {vowelCount,BMICalculator} = require('./function')

const app = express();
const port = 8080;
const path = require('path');

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});


app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});


// store uploaded files in "uploads/" folder
const upload = multer({ storage: multer.memoryStorage() });
app.post('/fileCounter', upload.single('uploadedFile'), (req, res) => {
    const fileContents = req.file.buffer.toString(); // as text
    

    res.send(vowelCount(fileContents));
});
app.use(express.urlencoded({ extended: true }));

app.post('/BMICalculation', (req, res) => {
    let heightFeet = Number(req.body.Height);
    let inches = Number(req.body.Inches);
    let weight = Number(req.body.Weight);
    res.send(BMICalculator(weight,heightFeet,inches));

    

   
});

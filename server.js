const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000; 

app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.post('/calculate-bmi', (req, res) => {

    const weight = parseFloat(req.body.weight.replace(',', '.'));
    const height = parseFloat(req.body.height.replace(',', '.'));


    if (!weight || !height || weight <= 0 || height <= 0) {
        return res.send('<h1 style="color:white; background:#0f172a; height:100vh; display:flex; align-items:center; justify-content:center; margin:0;">Error: Enter numbers greater than zero!</h1>');
    }


    const bmi = (weight / (height * height)).toFixed(1);
    

    let category = "";
    let color = "";

    if (bmi < 18.5) { category = "Underweight"; color = "#38bdf8"; }
    else if (bmi < 24.9) { category = "Normal"; color = "#10b981"; }
    else if (bmi < 29.9) { category = "Overweight"; color = "#f59e0b"; }
    else { category = "Obese"; color = "#ef4444"; }

   
    res.send(`
        <body style="background:#0f172a; color:white; font-family:sans-serif; display:flex; align-items:center; justify-content:center; height:100vh; margin:0;">
            <div style="background:#1e293b; padding:40px; border-radius:16px; border:1px solid #334155; text-align:center; width:350px;">
                <h3 style="color:#94a3b8; font-size:14px; text-transform:uppercase;"> Your Result</h3>
                <div style="font-size:64px; font-weight:bold; color:${color}; margin:15px 0;">${bmi}</div>
                <p style="font-size:20px; margin-bottom:30px;">${category}</p>
                <a href="/" style="color:#38bdf8; text-decoration:none; font-weight:bold;">← Back</a>
            </div>
        </body>
    `);
});

app.listen(PORT, () => console.log(`Server: http://localhost:${PORT}`));
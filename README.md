# Ex.06 Design of a Standard Calculator
## Date:6-12-26

## AIM:
To design a web application for a standard calculator with minimum five operations using JavaScript.

## DESIGN STEPS:

### Step 1:
Clone the github repository and create Django admin interface.

### Step 2:
Change settings.py file to allow request from all hosts.

### Step 3:
Use CSS for creating attractive colors.

### Step 4:
Write JavaScript program for implementing five different operations.

### Step 5:
Validate the HTML and CSS code.

### Step 6:
Publish the website in Localhost.

## PROGRAM :
html code
```
<html>
    <head>
        <title>calculator</title>
        <script src="cal.js"></script>
    </head>
    <body>
        <h1>NETHAJI SAMARANJ</h1>
        <h2>26015547</h2>
         <input type="text" readonly id="t1">
         <br>
         <button onclick="Append('1')">1</button>
         <button onclick="Append('2')">2</button>
         <button onclick="Append('3')">3</button>
         <button onclick="Append('+')">+</button>
         <br>
         <button onclick="Append('4')">4</button>
         <button onclick="Append('5')">5</button>
         <button onclick="Append('6')">6</button>
         <button onclick="Append('-')">-</button>
         <br>
         <button onclick="Append('7')">7</button>
         <button onclick="Append('8')">8</button>
         <button onclick="Append('9')">9</button>
         <button onclick="Append('*')">*</button>
         <br>
         <button onclick="Append('0')">0</button>
         <button onclick="Append('/')">/</button>
         <button onclick="Result()">=</button>
         <button onclick="document.getElementById('t1').value=''">AC</button>
         
        </body>
        
</html>
```

script code
```
function Append(x)
{
    document.getElementById('t1').value+=x;

}
function Result()
{
var expr=document.getElementById('t1').value;
var result=eval(expr);
document.getElementById('t1').value=result;      
}
```
## OUTPUT:
web page
![alt text](<Screenshot 2026-12-06 214046.png>)
server page
![alt text](image.png)

## RESULT:
The program for designing a standard calculator using HTML, CSS and JavaScript is executed successfully.

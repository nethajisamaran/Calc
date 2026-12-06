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
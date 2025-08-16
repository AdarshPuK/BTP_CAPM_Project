module.exports = (srv) => {
srv.on('hello',(req,res)=>{
if(!req.data.name){
req.data.name = 'Adarsh';
}
return "Hey Amigo ! " + req.data.name;
});
}
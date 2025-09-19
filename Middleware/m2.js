function configurableMiddleware(options){
    return (req,res,next)=>{
        if(options.enabled)
        {
            console.log(`we receive a ${req.method} request at ${Date.now().toLocaleString()} at ${req.url} path`);
        }
        next();
    }
}
module.exports = configurableMiddleware;
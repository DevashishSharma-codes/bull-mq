const {Queue} = require('bullmq');
const notificationQueue = new Queue('email-queue',{
    connection : {
        host : 'localhost',
        port : 6379
    }
});

async function init(){
   const result = await notificationQueue.add("send-email",{
        email : "devashishsharma.dev",
        subject : "Welcome to our service",
        body: "Thank you for registering with us"
    }) 
    console.log("job added to queue" , result.id);
}

init();
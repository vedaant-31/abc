// function getUser(username, cb){
//     console.log(`getting userid for ${username}`)
//     setTimeout(()=>{
//         cb({id:3112, username:username})
//     },2000)

// }
// function getUserPosts(id, cb2){
//     console.log(id + ' received' )
//     console.log(`getting posts for ${id} `)
//     setTimeout(()=>{
//         cb2(['gmpost','gnpost','gapost','gepost'])
//     },3000)
// }
// getUser("vedant.31", function(dets){
//     getUserPosts(dets.id, function(posts){
//         console.log(posts)
//     })
// })



function getId(username, cb1){
    console.log(`Getting userId for ${username}`)
    setTimeout(()=>{
        cb1({id:3112, username:username})
    },1000)
}

function getPost(userid, cb2){
    console.log(`getting posts for ${userid}...`)
    setTimeout(()=>{
        cb2(['gmpost', 'gnpost', 'gepost'])
    },4000)
}

function getComments(post, cb){
    console.log(`Fetching comments for ${post}`);
    setTimeout(()=>{
        cb(["Nice!", "Awesome!", "Cool"]);
    }, 6000);
}

getId('vedant.31', function(userdets){
    getPost(userdets.id, function(posts){
        getComments(posts[0], function(comments){
            console.log('Comments: '+  comments)
        })
    })
    
})



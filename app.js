

const grids= document.querySelector(".grids")

const loadPost = async ()=>{
    try{
        const response= await fetch ('https://jsonplaceholder.typicode.com/posts')
        const posts = await response.json()
        
        posts.forEach(post=>{
            const wrapper= document.createElement("div")
            const card= document.createElement("div")
            const body= document.createElement("p")
            const title = document.createElement("h4")

            body.textContent= post.body
            title.textContent=post.title
            
            card.classList.add("card")
            wrapper.classList.add("wrapper")

            card.appendChild(body)
            wrapper.appendChild(card)
            wrapper.appendChild(title)
            grids.appendChild(wrapper)
        })
    }catch (error){
        grids.classList.add("error")
        grids.innerHTML=`
        <span>Failed to load posts:  ${error.message}</span>
        `
    }
}

loadPost()
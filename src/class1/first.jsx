import { useState } from "react"
function First(){ //  functional component

    let name = "Rahul"
    let City = "Prayagraj"
    let skills = ["React" , "Python" , "js" , "Html"]
    return(
        <>
        <h1>This is my First React Page component</h1>
        <h2>My name is {name} and i live in {City}</h2>
        <h2>
            Skills:
            {
                skills.map((e)=>(
                    `${e}  `
                ))
                
            }
        </h2>
        </>
    )
}


export default First

export function First1(){  // We can only use default for only one rest will be export like this
    return(
        <>
        <h1>This is my Second component</h1>
        </>
    )
}


// conditional component
export function First2(){
    let age = 75
    let status = false
    return(
        <>
        <h1>
            {(age >= 21)?"Eligible" :"Not Eligible"}
        </h1>

        <h2>
            {
                status && <p>Show Paragraph</p>
            }
        </h2>
        </>
    )
}

export function StateComponent(){
    let [count , setCount] = useState(0)
    console.log(count) // current , bount dispatchedsetstate (ki update krna current value ko)

    function increase(){
        setCount(count+1);
    }
    function decrease(){
        setCount(count-1);
    }

    let [status , setstatus] = useState(true)
    console.log(status)
    return(
        <>
            <h1>useState Hook</h1>
            <button onClick={increase}>+</button>
            <h3>{count}</h3>
            <button onClick={decrease}>-</button>

            <div>
                <button onClick = {()=>{ setstatus(!status)}}>
                    {
                       (status)? "Hide Para" : "Show Para"
                    }
                    </button>
                { 
                
                status && <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eos id alias nostrum maxime vitae unde, labore ipsa voluptates qui corporis quod dolorem quia. A provident quae ratione at dolore nesciunt.
                Dolorum ullam beatae eos iste facilis blanditiis aliquid ab atque fuga quam. Tempore ipsa voluptate deleniti debitis quo, excepturi laboriosam iure commodi laudantium, alias voluptatem, est explicabo non repellendus quibusdam.
                Suscipit rem minima soluta. Doloribus placeat cum provident nemo soluta ullam suscipit, quaerat libero dignissimos natus magni id nam. Hic exercitationem quisquam cumque dignissimos sit dolorem harum vitae pariatur at!
                Dolores quasi nisi sapiente vel iusto ut fugiat necessitatibus, temporibus, repudiandae distinctio quis incidunt rerum? Impedit adipisci doloremque itaque exercitationem quisquam incidunt, corrupti animi eos minima, cupiditate sapiente libero quaerat?
                Voluptates perferendis ratione repellendus nam incidunt rem ipsam nostrum consequatur iusto, ducimus blanditiis ad asperiores porro impedit vel. Delectus velit sint quia praesentium accusantium voluptatibus officiis repudiandae iste, dolores provident!
                Et suscipit nemo, nisi pariatur ea dolorum! Cum fugiat sed aut porro tenetur nobis. Reiciendis perspiciatis exercitationem, ipsam sequi, quae laudantium officiis minus et asperiores pariatur quasi quam! Laborum, harum.
                Nemo distinctio dolore sequi ea culpa asperiores optio reprehenderit totam dignissimos aliquid illum ipsam consequatur facilis esse mollitia neque nulla eveniet consequuntur, voluptates, ad minima aut, non cum! Minima, officia.
                Omnis quam earum ipsum quia ratione distinctio porro repudiandae placeat assumenda, sint possimus reprehenderit fugiat voluptatum nostrum eius excepturi facilis voluptatibus ducimus vero? Non at aspernatur, asperiores error ea suscipit.
                Maiores unde hic odit dicta reprehenderit, laudantium, corporis mollitia dolorem aspernatur laboriosam animi eius, deleniti obcaecati repellendus vero quisquam dolore ducimus quo voluptatem commodi necessitatibus veniam nostrum eaque. Aliquam, saepe!
                Quis, sit optio temporibus laboriosam harum id ullam eaque, assumenda, ad cumque veniam libero voluptates reiciendis blanditiis fuga. Recusandae commodi fugit voluptatibus dolor laudantium accusamus voluptatem mollitia non quae. Iure!</p>
                
                }
            </div>
        </>
    )
}
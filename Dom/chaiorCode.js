    function add(lang){
       const li= document.createElement('li');
       li.innerHTML=`${lang}`
       document.querySelector('.language').appendChild(li)
    }
    add("python")
    add("hindi")

    function addlangopti(lang){
        const li=document.createElement('li');
        // const addtext=document.createTextNode(lang)
        // li.appendChild(addtext)

        // ye do line ka code ye single line likh rahi hai 
        li.appendChild(document.createTextNode(lang))
        document.querySelector('.language').appendChild(li)
    }
    addlangopti("rubby")

    //eddit
   const firstlang= document.querySelector("li:nth-child(2)")
//    firstlang.innerHTML="mojo"
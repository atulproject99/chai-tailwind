import { chaiCodeStyles } from "./styles.js";
document.querySelectorAll('*').forEach((element) => {

    // console.log(element)
    const elementClasses = element.classList;

    /// Convert in Array
    const classes = [...elementClasses]
    //console.log(elementClasses)

    /// Loop on classes
    classes.forEach((cls) => {
        if (cls.startsWith("chai-")) {

            const parts = cls.split('chai-');
            if (Object.hasOwn(chaiCodeStyles, parts[1])) {
                Object.assign(element.style, chaiCodeStyles[parts[1]])
            }
            element.classList.remove(cls)

        }
    })
})



///<div class="chai-bg-blue chai-text-black chai-p-5 "><div>
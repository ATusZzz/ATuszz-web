document.addEventListener("DOMContentLoaded", () => {
    const content = document.getElementById("content"); 
    const links = document.querySelectorAll(".menu_link"); 

    links.forEach(link => {
        link.addEventListener("click", async (e) => {
            e.preventDefault();

            document.querySelector(".sidebar li.active")?.classList.remove("active");
            link.parentElement.classList.add("active");

            const url = link.getAttribute("data-page");
            const response = await fetch(url);
            const html = await response.text();

            const newPage = document.createElement("div");
            newPage.classList.add("page_content"); 
            newPage.innerHTML = html;
            content.appendChild(newPage);

            const oldPage = content.querySelector(".page_content.active");
            
            setTimeout(() => {
                if (oldPage) {
                    oldPage.classList.remove("active");
                    oldPage.classList.add("exit");
                    setTimeout(() => oldPage.remove(), 500);
                }
                newPage.classList.add("active");
            }, 10);
        });
    });

    if(links.length > 0) links[0].click();
});
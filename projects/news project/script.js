const apiKey = "9652a19cc2bd498b9d8db8218cc5fa76";
const url = "https://newsapi.org/v2/everything?q=";

 window.addEventListener("load", fetchData("news"));

// https://newsapi.org/v2/everything?q=apple&from=2026-12-11&to=2026-12-11&sortBy=popularity&apiKey=9652a19cc2bd498b9d8db8218cc5fa76

const DemoArticle = [
    {
        source: {
            id: null,
            name: "BroBible"
        },

        author: "Braden Bjella",

        title: "Woman Leaves Tesla Sitting For A Day. Then She Tries To Go Out To Get Food—And It Won’t Unlock: ‘Why I Will Never Get A Tesla’",

        description: "Around the world, electric cars are taking over roadways—except in the United States. In many countries, the electric vehicle market has made incredible strides. For example, in China, more than half of all new car sales in 2025 were EVs or hybrids. This was …",

        url: "https://brobible.com/culture/article/tesla-battery-estimate/",

        urlToImage: "https://brobible.com/wp-content/uploads/2026/12/Woman-leaves-Tesla-sitting-for-a-day.jpg?resize=1200,675",

        publishedAt: "2026-12-12T03:00:42Z",

        content: "Via @mylisarenee TikTok\r\nA woman says she parked her Tesla with 20 miles left. When she tried to use it the next day, the car was completely dead. What happened?\r\nAround the world, electric cars are … [+4301 chars]"
    }
];
async function fetchData(query) {

    const response = await fetch(`${url}${query}&apiKey=${apiKey}`);
    const data = await response.json();
    console.log(data);
    bindData(data.articles);
}

function bindData(articles)
{
    const newsGrid = document.querySelector(".news-grid");
    const newsCard = document.querySelector("#newsCardTemplate");
    newsGrid.innerHTML = "";
 
    articles.forEach(article => {
        if(!article.urlToImage) return;
        const cardClone = newsCard.content.cloneNode(true);

        fillCardData(cardClone, article);

        newsGrid.appendChild(cardClone);
        console.log("card apppended");
    });

}

function fillCardData(card, article)
{
    const newsImage = card.querySelector(".news-image");
    const newsSource = card.querySelector(".news-source");
    const newsDate = card.querySelector(".news-date");
    const newsTitle = card.querySelector(".news-title");
    const newsDescription = card.querySelector(".news-description");
    const newsAuthor = card.querySelector(".news-author");
    const newsLink = card.querySelector(".news-link");
    const date = new Date(article.publishedAt).toLocaleString(("en-US"),{
        timeZone: "Asia/Jakarta"
    });

    newsImage.src = article.urlToImage;
    newsTitle.textContent = article.title;
    newsSource.textContent = article.source.name;
    newsDescription.textContent = article.description;
    newsAuthor.textContent = article.author;
    newsDate.textContent = date;

    newsLink.href = article.url;
    newsLink.textContent = "Read More ->"
}

let selectedNavItem = null;
function onNavItemClick(data)
{
    fetchData(data.topic);
    const navItem = document.getElementById(data.id);
    selectedNavItem?.classList.remove("active");
    selectedNavItem = navItem;
    selectedNavItem.classList.add("active");
}

// bindData(DemoArticle);
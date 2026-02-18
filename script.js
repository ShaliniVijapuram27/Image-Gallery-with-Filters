const gallery = document.querySelector(".gallery");
const buttons = document.querySelectorAll(".buttons button");
const searchInput = document.getElementById("searchInput");

let currentCategory = "all";
let currentFiltered = [];
let currentIndex = 0;

let likes = {};
let ratings = {};
let comments = {};

const imagesData = [
{src:"mount.jpg",category:"nature",name:"Mountain",desc:"Mountains are massive landforms that rise high above surrounding terrain ranges created by tectonic activity"},
{src:"forest.jpg",category:"nature",name:"Forest",desc:"Forests cover 31% of the Earth's land surface, acting as critical ecosystems of the world's terrestrial biodiversity."},
{src:"river.jpg",category:"nature",name:"River",desc:"A river is a natural, flowing body, that moves downhill within a channel towards an ocean, lake, or another river."},
{src:"lake.jpg",category:"nature",name:"Lake",desc:"A  lake is a large, inland body of standing or slowly moving water situated in a basin."},
{src:"sunset.jpg",category:"nature",name:"Sunset",desc:"Sunset over sea."},

{src:"dog.jpg",category:"animals",name:"Dog",desc:"Friendly dog."},
{src:"puppy.jpg",category:"animals",name:"Puppy",desc:"Cute puppy."},
{src:"tiger.jpg",category:"animals",name:"Tiger",desc:"Wild tiger."},
{src:"lion.jpg",category:"animals",name:"Lion",desc:"Majestic lion."},
{src:"horse.jpg",category:"animals",name:"Horse",desc:"Running horse."},

{src:"laptop.jpg",category:"tech",name:"Laptop",desc:"Modern laptop."},
{src:"computer.jpg",category:"tech",name:"Computer",desc:"Desktop computer."},
{src:"phone.jpg",category:"tech",name:"Smartphone",desc:"Smartphone device."},
{src:"cam.jpg",category:"tech",name:"Camera",desc:"Professional camera."},
{src:"tab.jpg",category:"tech",name:"Tablet",desc:"Tech device."},

{src:"taj.jpg",category:"travel",name:"Taj Mahal",desc:"The Taj Mahal is a masterpiece,representing a white marble monument of love built by Shah Jahan in Agra."},
{src:"dwaraka.jpg",category:"travel",name:"Dwaraka Temple",desc:"Dwarka, the ancient, submerged, and holy capital of Lord Krishna located in Gujarat."},
{src:"mysore.jpg",category:"travel",name:"Mysore palace",desc:"Located in Mysore,The official residence of the Wadiyar dynasty."},
{src:"kashmir.jpg",category:"travel",name:"Kashmir",desc:"Snow point."},
{src:"charminar.jpg",category:"travel",name:"Charminar",desc:"Charminar is an iconic, 1591-built monument in Hyderabad representing the four directions."},

{src:"Biriyani.jpg",category:"food",name:"Biriyani",desc:"Delighful."},
{src:"fish.jpg",category:"food",name:"Fish",desc:"Fish Fry."},
{src:"prawns.jpg",category:"food",name:"Prawns",desc:"prawns fry."},
{src:"pizza.jpg",category:"food",name:"pizza",desc:"pizza."},
{src:"dosa.jpg",category:"food",name:"Dosa",desc:"Dosa."}
];

function renderGallery() {
    gallery.innerHTML = "";
    const searchText = searchInput.value.toLowerCase();

    currentFiltered = imagesData.filter(img =>
        (currentCategory==="all" || img.category===currentCategory) &&
        img.name.toLowerCase().includes(searchText)
    );

    currentFiltered.forEach((img,index)=>{
        const div=document.createElement("div");
        div.classList.add("image-item");
        div.innerHTML=`<img src="${img.src}" alt="${img.name}">`;
        div.onclick=()=>openModal(index);
        gallery.appendChild(div);
    });
}

buttons.forEach(btn=>{
    btn.onclick=()=>{
        buttons.forEach(b=>b.classList.remove("active"));
        btn.classList.add("active");
        currentCategory=btn.dataset.category;
        renderGallery();
    }
});

searchInput.addEventListener("keyup",renderGallery);

const modal=document.getElementById("modal");
const modalImg=document.getElementById("modalImg");
const modalTitle=document.getElementById("modalTitle");
const modalDesc=document.getElementById("modalDesc");

function openModal(index){
    currentIndex=index;
    const img=currentFiltered[index];
    modal.style.display="flex";
    modalImg.src=img.src;
    modalTitle.textContent=img.name;
    modalDesc.textContent=img.desc;
    updateLike();
    updateRating();
    renderComments();
}

document.querySelector(".close").onclick=()=>modal.style.display="none";
window.onclick=e=>{if(e.target===modal)modal.style.display="none"};

document.querySelector(".prev").onclick=()=>{
    if(currentIndex>0) openModal(currentIndex-1);
};

document.querySelector(".next").onclick=()=>{
    if(currentIndex<currentFiltered.length-1) openModal(currentIndex+1);
};

const likeBtn=document.getElementById("likeBtn");
const likeCount=document.getElementById("likeCount");

likeBtn.onclick=()=>{
    const key=currentFiltered[currentIndex].src;
    likes[key]=(likes[key]||0)+1;
    updateLike();
};

function updateLike(){
    const key=currentFiltered[currentIndex].src;
    likeCount.textContent=likes[key]||0;
}

const stars=document.querySelectorAll(".star");
const ratingValue=document.getElementById("ratingValue");

stars.forEach(star=>{
    star.onclick=()=>{
        const key=currentFiltered[currentIndex].src;
        ratings[key]=star.dataset.value;
        updateRating();
    };
});

function updateRating(){
    const key=currentFiltered[currentIndex].src;
    const value=ratings[key]||0;
    ratingValue.textContent=value;
    stars.forEach(star=>{
        star.classList.toggle("active",star.dataset.value<=value);
    });
}

const commentInput=document.getElementById("commentInput");
const commentList=document.getElementById("commentList");

document.getElementById("addComment").onclick=()=>{
    const key=currentFiltered[currentIndex].src;
    if(!comments[key]) comments[key]=[];
    if(commentInput.value.trim()!==""){
        comments[key].push(commentInput.value);
        commentInput.value="";
        renderComments();
    }
};

function renderComments(){
    const key=currentFiltered[currentIndex].src;
    commentList.innerHTML="";
    (comments[key]||[]).forEach(c=>{
        const li=document.createElement("li");
        li.textContent=c;
        commentList.appendChild(li);
    });
}

document.getElementById("downloadBtn").onclick=()=>{
    const link=document.createElement("a");
    link.href=modalImg.src;
    link.download="image.jpg";
    link.click();
};

renderGallery();

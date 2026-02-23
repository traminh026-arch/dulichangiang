// Loading
window.addEventListener("load",()=>{
    document.getElementById("loader").style.display="none";
    setTimeout(()=>{
        document.getElementById("promoPopup").style.display="flex";
    },1000);
});

// Dark mode
document.getElementById("darkToggle").onclick=()=>{
    document.body.classList.toggle("dark");
};

// Scroll Top
const scrollBtn=document.getElementById("scrollTop");
window.onscroll=()=>{
    scrollBtn.style.display=window.scrollY>300?"block":"none";
};

scrollBtn.onclick=()=>{
    window.scrollTo({top:0,behavior:"smooth"});
};

// Destination Data
const destinations=[
    {name:"Rừng Tràm Trà Sư",img:"https://ik.imagekit.io/tvlk/blog/2017/08/dam-chim-trong-khong-gian-xanh-muot-mat-cua-rung-tram-tra-su8.jpg?tr=q-70,c-at_max,w-1000,h-600"},
    {name:"Núi Cấm",img:"https://thamhiemmekong.com/wp-content/uploads/2019/09/nui-cam-5.jpg"},
    {name:"Hồ Tà Pạ",img:"https://mia.vn/media/uploads/blog-du-lich/kham-pha-ho-da-doi-ta-pa-tuyet-tinh-coc-giua-long-an-giang-4-1660655185.jpg"},
    {name:"Chợ nổi Long Xuyên",img:"https://www.vietourist.com.vn/public/frontend/uploads/kceditor/images/1620343193-thumbnail-width750height563.jpg"},
    {name:"Miếu Bà Chúa Xứ",img:"https://www.vietourist.com.vn/public/frontend/uploads/kceditor/images/9c365104199dbcc3e58c.jpg"}
];

const container=document.getElementById("destinationCards");

destinations.forEach(d=>{
    container.innerHTML+=`
    <div class="card">
        <img src="${d.img}">
        <h3>${d.name}</h3>
        <p>Điểm đến hấp dẫn tại Việt Nam.</p>
        <button class="btn-primary">Xem chi tiết</button>
    </div>
    `;
});

// Search
document.getElementById("searchInput").addEventListener("input",(e)=>{
    const value=e.target.value.toLowerCase();
    const cards=document.querySelectorAll(".card");
    cards.forEach(card=>{
        card.style.display=card.innerText.toLowerCase().includes(value)?"block":"none";
    });
});

// Tour Data
let tours=[
    {name:"Tour Rừng Tràm 1 ngày",price:1500000,days:1},
    {name:"Tour Núi Cấm 2N1Đ",price:2500000,days:2},
    {name:"Tour Khám phá An Giang 3N2Đ",price:3500000,days:3}
];

const tourList=document.getElementById("tourList");

function renderTours(data){
    tourList.innerHTML="";
    data.forEach(t=>{
        tourList.innerHTML+=`
        <div class="tour-card">
            <h3>${t.name}</h3>
            <p>${t.price.toLocaleString()} VND</p>
            <p>${t.days} ngày</p>
            <button class="btn-primary">Đặt tour</button>
        </div>
        `;
    });
}

renderTours(tours);

// Filter
document.getElementById("priceFilter").onchange=(e)=>{
    let value=e.target.value;
    let filtered=tours;
    if(value==="low") filtered=tours.filter(t=>t.price<5000000);
    if(value==="high") filtered=tours.filter(t=>t.price>=5000000);
    renderTours(filtered);
};

// Sort
document.getElementById("sortPrice").onchange=(e)=>{
    let value=e.target.value;
    let sorted=[...tours];
    if(value==="asc") sorted.sort((a,b)=>a.price-b.price);
    if(value==="desc") sorted.sort((a,b)=>b.price-a.price);
    renderTours(sorted);
};

// Form Validate
document.getElementById("bookingForm").addEventListener("submit",(e)=>{
    e.preventDefault();
    document.getElementById("formMessage").innerText="✅ Đặt tour thành công!";
});

// Review Slider
const reviews=[
    {name:"Anh Minh",content:"Tour rất tuyệt vời!"},
    {name:"Chị Lan",content:"Dịch vụ chuyên nghiệp."}
];

const slider=document.getElementById("reviewSlider");
let index=0;

function showReview(){
    slider.innerHTML=`
        <div>
            <h3>${reviews[index].name}</h3>
            <p>${reviews[index].content}</p>
        </div>
    `;
    index=(index+1)%reviews.length;
}

setInterval(showReview,3000);
showReview();

// Counter animation
let count=0;
let target=1500;
let counter=setInterval(()=>{
    count+=10;
    document.getElementById("visitorCount").innerText=count;
    if(count>=target) clearInterval(counter);
},20);

// Popup close
document.getElementById("closePopup").onclick=()=>{
    document.getElementById("promoPopup").style.display="none";
};
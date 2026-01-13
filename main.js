console.log("main.js loaded");

document.addEventListener("DOMContentLoaded", function () {
  console.log("DOM ready");

  try {
    // ====== Swiper - نفعّل لو مكتوب / موجود ======
    if (typeof Swiper !== "undefined") {
      try {
        if (document.querySelector(".mySwiper")) {
          new Swiper(".mySwiper", {
            loop: true,
            pagination: { el: ".swiper-pagination" },
            navigation: {
              nextEl: ".swiper-button-next",
              prevEl: ".swiper-button-prev",
            },
          });
          console.log("heroSwiper initialized");
        }
        if (document.querySelector(".products-swiper")) {
          new Swiper(".products-swiper", {
            loop: true,
            autoplay: {
              delay: 3000,
              disableOnInteraction: false,
            },
            pagination: { el: ".products-pagination", clickable: true },
            navigation: {
              nextEl: ".products-button-next",
              prevEl: ".products-button-prev",
            },
          });
          console.log("productsSwiper initialized");
        }
      } catch (err) {
        console.error("Swiper init error:", err);
      }
    } else {
      console.warn(
        "Swiper library NOT loaded — skipping Swiper initialization."
      );
    }

    // ====== Pagination logic ======
    const products = document.querySelectorAll(".pro-card");
    const pagination = document.getElementById("pagination");
    const dropdownBtn = document.getElementById("dropdownMenuButton"); // الزر اللى يعرض القيمة
    const dropdownMenu = document.querySelector(".dropdown-menu");

    if (!pagination) {
      console.warn(
        "#pagination element NOT found. Pagination will be skipped."
      );
    }

    if (!products || products.length === 0) {
      console.log(
        "No .pro-card elements found on this page. Skipping pagination."
      );
    }

    // لو مفيش pagination أو مفيش منتجات نوقف الجزء ده بهدوء
    if (pagination && products && products.length > 0) {
      let currentPage = 1;
      // قيمة افتراضية: لو فيه زر بنص، نخد منها وإلا 10
      let itemsPerPage = parseInt(dropdownBtn?.textContent) || 10;

      function showPage(page) {
        const start = (page - 1) * itemsPerPage;
        const end = page * itemsPerPage;
        products.forEach((product, index) => {
          product.style.display =
            index >= start && index < end ? "block" : "none";
        });
      }

      function setupPagination() {
        pagination.innerHTML = "";
        const pageCount = Math.max(
          1,
          Math.ceil(products.length / itemsPerPage)
        );
        for (let i = 1; i <= pageCount; i++) {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.textContent = i;
          btn.classList.add("btn", "btn-light", "m-1");
          if (i === currentPage) btn.classList.add("active");
          btn.addEventListener("click", () => {
            currentPage = i;
            showPage(currentPage);
            setupPagination();
          });
          pagination.appendChild(btn);
        }
      }

      // event delegation لاختيار قيمة من dropdown (آمن لكل صفحاتك)
      document.body.addEventListener("click", function (e) {
        const clicked = e.target.closest(".dropdown-item");
        if (!clicked) return;
        // تأكد إن العنصر جزء من dropdown-menu
        if (!clicked.closest(".dropdown-menu")) return;

        e.preventDefault();
        const val = parseInt(clicked.textContent.trim());
        if (!isNaN(val) && val > 0) {
          itemsPerPage = val;
          currentPage = 1;
          if (dropdownBtn) dropdownBtn.textContent = clicked.textContent.trim();
          showPage(currentPage);
          setupPagination();
          console.log("Items per page changed to", itemsPerPage);
        } else {
          console.warn("Invalid dropdown number:", clicked.textContent);
        }
      });

      // أول تحميل
      showPage(currentPage);
      setupPagination();
      console.log("Pagination initialized:", {
        products: products.length,
        itemsPerPage,
      });
    }

    // ====== Mobile menu toggle (لو محتاجينه هنا) ======
    window.toggleMenu = function () {
      const menu = document.getElementById("mobile-menu");
      if (!menu) {
        console.warn("mobile-menu element not found");
        return;
      }
      menu.classList.toggle("open");
    };
  } catch (globalErr) {
    console.error("Unexpected error in main.js:", globalErr);
  }
});

function showContent(contentId, event) {
  var contents = document.getElementsByClassName("tab-content");
  for (var i = 0; i < contents.length; i++) {
    contents[i].classList.remove("active");
  }

  var buttons = document.getElementsByClassName("tab-button");
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("active");
  }

  document.getElementById(contentId).classList.add("active");
  event.currentTarget.classList.add("active");

  // هنا التريك: لو فتحنا تاب الـ Reviews ننادي على update
  if (contentId === "reviewsContent" && window.reviewsSwiper) {
    setTimeout(() => {
      window.reviewsSwiper.update();
      console.log("reviewsSwiper updated after tab shown");
    }, 100);
  }
}

var reviewsSwiper = new Swiper(".myReviewsSwiper", {
  effect: "coverflow",
  grabCursor: true,
  centeredSlides: true,
  slidesPerView: "auto",
  coverflowEffect: {
    rotate: 50,
    stretch: 0,
    depth: 100,
    modifier: 1,
    slideShadows: true,
  },
  pagination: {
    el: ".reviews-pagination",
    clickable: true,
  },
});

// الحل السحري 👇
setTimeout(() => {
  reviewsSwiper.update();
}, 300);

const swiper = new Swiper(".swiper", {
  loop: true,
  spaceBetween: 20,

  // أسهم التنقل
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  breakpoints: {
    0: {
      slidesPerView: 2,
      spaceBetween: 10,
    },
    576: {
      slidesPerView: 3,
      spaceBetween: 20,
    },

    992: {
      slidesPerView: 5,
      spaceBetween: 30,
    },
  },
});
document.addEventListener('DOMContentLoaded', function() {
    const searchIcon = document.querySelector('.search-icon');
    const searchContainer = document.querySelector('.search-input-container');

    searchIcon.addEventListener('click', function(event) {
        event.preventDefault(); 
        
        if (searchContainer.style.display === 'none' || searchContainer.style.display === '') {
            searchContainer.style.display = 'flex'; // استخدام flex أو block
            searchContainer.querySelector('.search-input').focus(); 
        } else {
            searchContainer.style.display = 'none';
        }
    });

    document.addEventListener('click', function(event) {
        const isClickInside = searchContainer.contains(event.target) || searchIcon.contains(event.target);
        if (!isClickInside && searchContainer.style.display !== 'none') {
            searchContainer.style.display = 'none';
        }
    });
});

const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // إزالة التفعيل من كل الفلاتر
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // تفعيل الفلتر المختار
        button.classList.add("active");

        // معرفة التصنيف المختار
        const filter = button.dataset.filter;

        // عرض المشروبات حسب التصنيف
        menuCards.forEach(card => {

            if (
                filter === "all" ||
                card.dataset.category === filter
            ) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }

        });

    });

});

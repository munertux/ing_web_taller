(function () {
    var tabs = document.querySelectorAll('.category-tab');
    var cards = document.querySelectorAll('.product-card');

    function applyFilter(category) {
        cards.forEach(function (card) {
            var matches = category === 'todos' || card.dataset.category === category;
            card.style.display = matches ? '' : 'none';
        });
    }

    tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
            tabs.forEach(function (t) { t.classList.remove('is-active'); });
            tab.classList.add('is-active');
            applyFilter(tab.dataset.category);
        });
    });
})();

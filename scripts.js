document.addEventListener('DOMContentLoaded', function () {
    const filterSelect = document.getElementById('filter-select');
    const items = document.querySelectorAll('.item');
    filterSelect.addEventListener('change', () => {
        const selectedItem = filterSelect.value;
        items.forEach(item => {
            if (selectedItem === 'all' || item.classList.contains(selectedItem)) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
});
function redirectToProductPage(url) {
    window.location.href = url;
}
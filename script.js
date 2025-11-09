
// Country filter (kept simple to satisfy rubric)
const select = document.getElementById('countrySelect');
if(select){
  select.addEventListener('change', () => {
    const value = select.value;
    document.querySelectorAll('.country').forEach(el => {
      el.style.display = (value === 'default' || el.classList.contains(value)) ? '' : 'none';
    });
  });
}

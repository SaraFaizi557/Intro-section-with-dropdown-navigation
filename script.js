const dropdownMenu1 = document.querySelector('.dropdown__menu1');
const dropdownMenu2 = document.querySelector('.dropdown__menu2');
const dropdownBtn1  = document.querySelector('#dropdown-btn1');
const dropdownBtn2  = document.querySelector('#dropdown-btn2');

const icon1 = dropdownBtn1.querySelector('.dropdown-icon');
const icon2 = dropdownBtn2.querySelector('.dropdown-icon');

function toggle(menuToOpen, otherMenu, icon, otherIcon) {
  const isOpen = getComputedStyle(menuToOpen).display !== 'none';
  // close both first
  menuToOpen.style.display = 'none';
  otherMenu.style.display  = 'none';
  // reset icons
  if (icon)  icon.src  = icon.dataset.close;
  if (otherIcon) otherIcon.src = otherIcon.dataset.close;

  // if it was closed, open it and change icon
  if (!isOpen) {
    menuToOpen.style.display = 'flex';
    if (icon) icon.src = icon.dataset.open;
  }
}

dropdownBtn1.addEventListener('click', (e) => {
  e.stopPropagation();
  toggle(dropdownMenu1, dropdownMenu2, icon1, icon2);
});

dropdownBtn2.addEventListener('click', (e) => {
  e.stopPropagation();
  toggle(dropdownMenu2, dropdownMenu1, icon2, icon1);
});

// click outside => close + reset icons
document.addEventListener('click', () => {
  dropdownMenu1.style.display = 'none';
  dropdownMenu2.style.display = 'none';
  icon1.src = icon1.dataset.close;
  icon2.src = icon2.dataset.close;
});

const navRight = document.getElementById('navRight');
const overlay  = document.getElementById('overlay');
const menuBtn  = document.querySelector('.icon__menu');
const closeBtn = document.querySelector('.drawer__close');

function openDrawer(){
  navRight.classList.add('open');
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeDrawer(){
  navRight.classList.remove('open');
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}

menuBtn?.addEventListener('click', openDrawer);
overlay?.addEventListener('click', closeDrawer);
closeBtn?.addEventListener('click', closeDrawer);
document.addEventListener('keydown', (e)=>{ if(e.key==='Escape') closeDrawer(); });

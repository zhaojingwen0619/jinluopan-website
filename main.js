// 功能 1：点击核心业务大标题，展开/收起下层业务详情
document.querySelectorAll(".accordion-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.parentElement;
    item.classList.toggle("open");
    const icon = btn.querySelector(".accordion-icon");
    if (icon) {
      icon.textContent = item.classList.contains("open") ? "−" : "+";
    }
  });
});

// 功能 2：从首页点击 #geo / #rs / #ai 跳转到核心业务页时，自动展开对应的那一项手风琴面板
function openAccordionByHash() {
  const hashId = window.location.hash.replace("#", "");
  if (!hashId) return;
  const targetItem = document.getElementById(hashId);
  if (targetItem && targetItem.classList.contains("accordion-item")) {
    document.querySelectorAll(".accordion-item").forEach((item) => {
      item.classList.remove("open");
      const icon = item.querySelector(".accordion-icon");
      if (icon) icon.textContent = "+";
    });
    targetItem.classList.add("open");
    const activeIcon = targetItem.querySelector(".accordion-icon");
    if (activeIcon) activeIcon.textContent = "−";
  }
}
openAccordionByHash();
window.addEventListener("hashchange", openAccordionByHash);

// 功能 3：点击解决方案标签，切换对应的下层技术路线详情
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));

    btn.classList.add("active");
    const target = document.getElementById(btn.dataset.target);
    if (target) target.classList.add("active");
  });
});
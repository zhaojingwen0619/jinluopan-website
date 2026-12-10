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

// 功能 2：点击解决方案标签，切换对应的下层技术路线详情
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));

    btn.classList.add("active");
    const target = document.getElementById(btn.dataset.target);
    if (target) target.classList.add("active");
  });
});
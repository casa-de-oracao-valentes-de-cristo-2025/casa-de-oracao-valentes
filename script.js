const zap =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 00-8.6 15L2 22l5.2-1.4A10 10 0 1012 2zm5 14c-.3.7-1.4 1.3-2.1 1.4-1.6.2-4-.8-5.900-3S6.600 10 7.400 8.300c.3-.6.8-1 1.4-.8l1 2.200c.100.300-.600 1-.700 1.200.800 1.700 2.300 3 4 3.800.3-.2.9-1.2 1.200-1.200l2.400 1.100c.3.200.5.8.3 1.400z"/></svg>';
document.querySelectorAll("[data-wa]").forEach((a) => {
  a.href =
    "https://wa.me/55" +
    (a.dataset.wa || "13997202636") +
    "?text=" +
    encodeURIComponent(a.dataset.msg || "Olá! Vim pelo site.");
  a.target = "_blank";
  a.rel = "noopener";
  a.title = "Abre o WhatsApp em nova aba";
  if (a.classList.contains("cta"))
    a.innerHTML =
      "<i>" +
      zap +
      "</i><span>" +
      a.textContent +
      "<small>Abre o WhatsApp</small></span>";
});
const barra = document.querySelector(".barra");
if ("IntersectionObserver" in window) {
  const vis = new Set(),
    ob = new IntersectionObserver((es) => {
      es.forEach((e) =>
        e.isIntersecting ? vis.add(e.target) : vis.delete(e.target),
      );
      barra.classList.toggle("fora", vis.size > 0);
    });
  document.querySelectorAll("main .cta").forEach((c) => ob.observe(c));
  if (matchMedia("(prefers-reduced-motion: no-preference)").matches) {
    const io = new IntersectionObserver((es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visivel");
          io.unobserve(e.target);
        }
      }),
    );
    document
      .querySelectorAll("section h2,.item,.dor li,figure,details")
      .forEach((el) => {
        el.classList.add("surge");
        io.observe(el);
      });
  }
} else barra.classList.remove("fora");
document.querySelectorAll(".q img").forEach((i) => {
  const q = i.parentNode,
    fim = () => {
      q.classList.remove("carregando");
      if (!i.naturalWidth) i.remove();
    };
  q.classList.add("carregando");
  i.addEventListener("load", fim);
  i.addEventListener("error", fim);
  if (i.complete && i.naturalWidth) fim();
});
const b = document.getElementById("copiar"),
  s = document.getElementById("st");
b.onclick = async () => {
  try {
    await navigator.clipboard.writeText("31162877000102");
    b.textContent = "✓ Chave copiada";
    s.textContent = "Confira o nome do favorecido no banco.";
  } catch (e) {
    s.textContent = "Não foi possível copiar. Selecione a chave acima.";
  }
};
const tr = document.querySelector(".trilha");
if (tr && "IntersectionObserver" in window)
  new IntersectionObserver(
    ([e]) => {
      if (e.intersectionRatio >= 0.6) tr.classList.add("andando");
      else if (!e.isIntersecting) tr.classList.remove("andando");
    },
    { threshold: [0, 0.6] },
  ).observe(tr);

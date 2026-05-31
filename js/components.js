(function () {
  function getOptionValue(option) {
    return option.getAttribute("data-value") || option.textContent.trim();
  }

  document.addEventListener("click", function (event) {
    var option = event.target.closest(".rds-selector__option");

    if (!option) {
      return;
    }

    var selector = option.closest(".rds-selector");
    var summary = selector && selector.querySelector(".rds-selector__summary");
    var options = selector && selector.querySelectorAll(".rds-selector__option");

    if (!selector || !summary || !options) {
      return;
    }

    options.forEach(function (item) {
      item.setAttribute("aria-selected", item === option ? "true" : "false");
    });

    summary.textContent = option.textContent.trim();
    selector.setAttribute("data-value", getOptionValue(option));
    selector.open = false;
    summary.focus();
  });
})();

import Dashboard from "./js/Dashboard.js"

document.addEventListener("DOMContentLoaded", () => {
  const dashboard = new Dashboard("dashboard")

  const controls = document.querySelector(".controls")
  controls.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
      const widgetType = e.target.dataset.widget
      if (widgetType) {
        dashboard.addWidget(widgetType)
      }
    }
  })
})

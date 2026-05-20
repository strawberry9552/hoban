const element = document.querySelector("#graybox2");
const scrollTarget = window;
const animationName = "intro";
const start = 0;
const end = () =>
  document.documentElement.scrollHeight - document.documentElement.offsetHeight;

const animation = new ScrollAnimation(
  element,
  scrollTarget,
  animation,
  start,
  end,
);

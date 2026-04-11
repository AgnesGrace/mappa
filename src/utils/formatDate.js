const dateOptions = {
  day: "numeric",
  month: "long",
  year: "numeric",
};
export function formatDate(date) {
  new Intl.DateTimeFormat("en", dateOptions).format(new Date(date));
}

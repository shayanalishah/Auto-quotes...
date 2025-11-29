export default function handler(req, res) {
  const { id } = req.query;
  const links = {
    "go-car-quote-auto-insurance":
"https://adswinleads.o18.link/c?o=21843210&m=21935&a=721565&aff_click_id={replace_it}&sub_aff_id={replace_it}",
"super-auto-budget":
"https://adswinleads.o18.link/c?o=21812552&m=21935&a=721565&aff_click_id={replace_it}&sub_aff_id={replace_it}"
"auto-quote-hub": 
"https://adswinleads.o18.link/c?o=21852507&m=21935&a=721565&aff_click_id={replace_it}&sub_aff_id={replace_it}"

  };
  res.redirect(302, links[id] || "https://google.com");
}

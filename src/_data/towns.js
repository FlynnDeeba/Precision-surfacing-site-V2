// Towns listed in the "Areas we cover" block on the service pages.
// resin / driveways = slug of an existing location page (src/_data/locations.js), if there is one.
// Resin pages link to the resin location page where it exists, other services to the driveways page.
module.exports = [
  { name: "Taverham", driveways: "taverham" },
  { name: "Norwich", resin: "norwich", driveways: "norwich" },
  { name: "King's Lynn", resin: "kings-lynn", driveways: "kings-lynn" },
  { name: "Fakenham", driveways: "fakenham" },
  { name: "Dereham", driveways: "dereham" },
  { name: "Holt", resin: "holt", driveways: "holt" },
  { name: "Cromer", driveways: "cromer" },
  { name: "Sheringham", resin: "sheringham", driveways: "sheringham" },
  { name: "Wells-next-the-Sea" },
  { name: "North Walsham", driveways: "north-walsham" },
  { name: "Aylsham", resin: "aylsham", driveways: "aylsham" },
  { name: "Wroxham", resin: "norfolk-broads", driveways: "norfolk-broads" },
  { name: "Great Yarmouth" },
  { name: "Hunstanton" },
  { name: "Swaffham" },
  { name: "Downham Market" },
  { name: "Watton" },
  { name: "Wymondham", resin: "wymondham", driveways: "wymondham" },
  { name: "Attleborough" },
  { name: "Thetford" },
  { name: "Diss" }
];

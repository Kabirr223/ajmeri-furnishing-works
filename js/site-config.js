/**
 * Single source of truth for business details and action links.
 */
(function (global) {
  function wa(text) {
    return "https://wa.me/919924351820?text=" + encodeURIComponent(text);
  }

  global.SITE = {
    name: "AJMERI FURNISHING WORKS",
    nameDisplay: "Ajmeri Furnishing Works",
    tagline: "Comfort starts here.",
    categoriesLine: "Mattresses • Pillows • Sleep Accessories • PU Foam",
    contactPerson: "Mohammed Ajmeri",
    phoneDisplay: "9924351820",
    phoneIntl: "+91 9924351820",
    phoneTel: "tel:+919924351820",
    whatsappUrl: wa("Hello, I would like to know more about your products."),
    whatsappTopics: {
      mattresses: wa("Hello, I would like to know more about mattresses."),
      pillows: wa("Hello, I would like to know more about pillows."),
      accessories: wa("Hello, I would like to know more about sleep accessories."),
      foam: wa("Hello, I would like to know more about PU foam."),
    },
    mapsQuery: "AJMERI FURNISHING WORK, Shop No 2, Madina Complex, Madina Masjid, Sanjan, Gujarat 396150",
    mapsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=" +
      encodeURIComponent(
        "AJMERI FURNISHING WORK, Shop No 2, Madina Complex, Madina Masjid, Sanjan, Gujarat 396150"
      ),
    mapsSearchUrl:
      "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent(
        "AJMERI FURNISHING WORK, Shop No 2, Madina Complex, Madina Masjid, Sanjan, Gujarat 396150"
      ),
    addressLines: [
      "AJMERI FURNISHING WORK",
      "Shop No 2, Madina Complex",
      "Madina Masjid, Sanjan",
      "Gujarat 396150",
    ],
    addressOneLine:
      "AJMERI FURNISHING WORK, Shop No 2, Madina Complex, Madina Masjid, Sanjan, Gujarat 396150",
  };
})(window);

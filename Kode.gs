function doGet(e) {
  try {
    return HtmlService.createHtmlOutputFromFile("index")
      .setTitle("Score Mabar Newton Badminton")
      .addMetaTag("viewport", "width=device-width, initial-scale=1")
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
  } catch (err) {
    return HtmlService.createHtmlOutput(
      "<h3>Gagal memuat halaman</h3><pre>" + err.message + "</pre>"
    );
  }
}
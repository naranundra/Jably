// "Зөвлөгөө авах" формын мэдээллийг Google Sheet-д бичиж, имэйлээр мэдэгдэнэ.
// Суулгах заавар: integrations/README.md
const SHEET_NAME = 'Leads'
const NOTIFY_EMAIL = '' // хоосон бол скриптийн эзэнд (танд) илгээнэ

function doPost(e) {
  const p = (e && e.parameter) || {}
  if (p.website) return reply(true) // honeypot: робот л бөглөнө

  const name = clean(p.name)
  const phone = clean(p.phone)
  if (!name || !phone) return reply(false)

  const lock = LockService.getScriptLock()
  lock.waitLock(10000)
  try {
    const book = SpreadsheetApp.getActiveSpreadsheet()
    let sheet = book.getSheetByName(SHEET_NAME)
    if (!sheet) {
      sheet = book.insertSheet(SHEET_NAME)
      sheet.appendRow(['Огноо', 'Нэр', 'Утас', 'Хэл'])
    }
    sheet.appendRow([new Date(), asText(name), asText(phone), asText(clean(p.lang))])
  } finally {
    lock.releaseLock()
  }

  // имэйл амжилтгүй болсон ч мэдээлэл Sheet-д аль хэдийн хадгалагдсан
  try {
    MailApp.sendEmail(
      NOTIFY_EMAIL || Session.getEffectiveUser().getEmail(),
      'JABLY: шинэ зөвлөгөөний хүсэлт',
      'Нэр: ' + name + '\nУтас: ' + phone + '\nХэл: ' + clean(p.lang),
    )
  } catch (error) {
    console.error(error)
  }
  return reply(true)
}

function clean(value) {
  return String(value || '').trim().slice(0, 100)
}

// Sheet дээр томьёо болж ажиллахаас сэргийлнэ (+976... дугаар ч хэвээр үлдэнэ)
function asText(value) {
  return /^[=+\-@]/.test(value) ? "'" + value : value
}

function reply(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok }))
    .setMimeType(ContentService.MimeType.JSON)
}

# Формыг Google Sheet + имэйлтэй холбох

1. https://sheets.new хаягаар шинэ Sheet үүсгэнэ.
2. Цэснээс **Extensions → Apps Script** нээнэ.
3. Байгаа кодыг устгаад `google-apps-script.gs` файлын кодыг бүтнээр нь хуулж, хадгална.
   Мэдэгдлийг өөр хаягт авах бол `NOTIFY_EMAIL`-д бичнэ.
4. **Deploy → New deployment → Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Зөвшөөрөл асуухад өөрийн бүртгэлээр зөвшөөрнө.
6. Гарсан `https://script.google.com/macros/s/.../exec` хаягийг хуулна.
7. Төслийн үндсэн хавтсанд `.env.local` файл үүсгэж бичнэ:

       VITE_LEADS_URL=https://script.google.com/macros/s/.../exec

8. `npm run dev`-ийг дахин асаана. Hosting дээр мөн адил `VITE_LEADS_URL` тохируулаад дахин build хийнэ.

Кодыг дараа нь өөрчилбөл **Deploy → Manage deployments → Edit → New version** хийнэ.

Энэ хаяг нийтэд ил байдаг тул хэн ч мэдээлэл илгээж чадна. Спам ихэсвэл CAPTCHA нэмнэ.

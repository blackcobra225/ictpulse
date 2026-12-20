ICT Pulse 1.0.0
Online Exam Platform

FILES
- index.html  Student login, registration and student area
- admin.html  Admin setup, Admin login and Admin area
- style.css   All page styles
- app.js      All application logic
- data.json   Starting configuration, points rules, badge definitions and empty collections

INSTALL
1. Upload all five files together to the same hosting folder.
2. Use HTTPS hosting where possible.
3. Open admin.html first.
4. Enter the institute/platform name, Admin name and a private 4-6 digit Admin PIN.
5. Add students, create exams and schedule Daily Quiz/seasons from the Admin area.
6. Give students the index.html address. Students log in with the index number and PIN given by Admin, or register for approval.

DATA AND BACKUP
- This package stores students, exams, answers, uploaded files, payment proofs and settings in the browser on each device.
- It does not provide multi-device sync or server-verified accounts by itself. A connected backend is required for shared live data across different phones/computers and secure server authentication.
- Use Admin > Settings & About > Data & backup > Export backup regularly. Keep backups private because they contain student records, PINs, answers and uploaded files.
- Import backup replaces the data in that browser.
- Clearing browser site data can remove the records in that browser, so keep a current backup.

NOTES
- No external font, image or JavaScript library is required. Excel/CSV question import and file-format downloads are built into app.js.
- When opened from local files, app.js uses its built-in starting configuration if data.json cannot be loaded. For admin.html and index.html to share the same browser records, open both from the same hosted folder/origin.
- Keep the Admin PIN private. It is chosen during first setup and is not printed in these files.

# CourseRegistration
Syftet med min app är att ta ut random registrerade kurser, där användarId, KursId och Registreringsstatus visas i en enkel lista. 
## Hur man kör
Först måste man starta Web Api lokalt på Rider, därefter öppnar man VSC terminal och skriver in npm run dev för att få upp den lokal hosten som är kopplad till API.  
När användaren klickar på knappen "Hämta Registrering" skickas ett GET-anrop till CourseRegistration där alla kursregistreringar hämtas.  
Därefter slumpar applikationen en registrering och skickar ett nytt Get-anrop.  
Därefter visas en random registrering som finns i API databasen.  
Pågrund av att API är skyddat med en API-nyckel skickas den med i headers för autentisiering.  
## AI-användning
AI användning har enbart används vid felsökning av inlagt CORS Policy i Rider, på grund av Middleware blockerade Options requests
## Annat
Koden använder fetch för att hämta data från Api.  
UseState för att hantera laddningsstatus och felmeddelande.  
Api-nyckel skickas hanteras och skickas i request headern.  
Try/Catch/Finally hanterar fel i exekvering av koden.  

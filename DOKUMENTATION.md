# Aufgabenverwaltung — Dokumentation

## Projektstruktur

```
AufgabenverwaltungFront - Kopie/
├── AufgabenverwaltungFront/     ← Angular Frontend
│   └── src/app/
│       ├── pages/
│       │   ├── login/           ← Loginseite
│       │   ├── dashboard/       ← Hauptseite mit Aufgabenliste
│       │   ├── task-form/       ← Formular zum Erstellen/Bearbeiten
│       │   └── models/          ← TypeScript Datenmodell
│       ├── services/
│       │   └── task.service.ts  ← HTTP-Anfragen zum Backend
│       └── pipes/
│           └── replace.pipe.ts  ← Hilfsfunktion für CSS-Klassen
├── TaskManagerApi/              ← .NET Backend (C#)
│   ├── Controllers/
│   │   └── TaskController.cs   ← API-Endpunkte (GET, POST, PUT, DELETE)
│   ├── Models/
│   │   └── TaskModel.cs        ← Datenbankmodell
│   ├── Data/
│   │   └── AppDbContext.cs     ← Datenbankverbindung (EF Core)
│   ├── Migrations/             ← Datenbankmigrationen
│   └── Program.cs              ← Startpunkt des Backends
├── angular.json                ← Angular Konfiguration
└── package.json                ← npm Abhängigkeiten
```

---

## Welche Datei macht was?

### Frontend (Angular)

| Datei | Was macht sie? |
|-------|----------------|
| `app.routes.ts` | Definiert welche URL welche Seite zeigt |
| `app.config.ts` | Startkonfiguration (Router, HTTP aktivieren) |
| `main.ts` | Einstiegspunkt — startet die Angular App |
| `index.html` | Haupt-HTML, enthält `<app-root>` |
| `styles.css` | Globale CSS-Styles für die ganze App |

### Seiten

| Ordner | Was macht er? |
|--------|---------------|
| `login/` | Loginformular — prüft admin/admin |
| `dashboard/` | Zeigt alle Aufgaben, Suche, Filter, Sortierung |
| `task-form/` | Formular zum Erstellen und Bearbeiten von Aufgaben |
| `models/task-item.ts` | TypeScript Interface — definiert wie eine Aufgabe aussieht |

### Services & Pipes

| Datei | Was macht sie? |
|-------|----------------|
| `task.service.ts` | Alle HTTP-Anfragen (GET, POST, PUT, DELETE, PATCH) |
| `replace.pipe.ts` | Ersetzt Leerzeichen durch Bindestriche für CSS-Klassen |

### Backend (C#)

| Datei | Was macht sie? |
|-------|----------------|
| `TaskController.cs` | API-Endpunkte: GET /api/tasks, POST, PUT, DELETE, PATCH |
| `TaskModel.cs` | Datenbankmodell (entspricht einer Tabelle in SQLite) |
| `AppDbContext.cs` | Verbindung zwischen C# und der SQLite-Datenbank |
| `Program.cs` | Startet das Backend, konfiguriert CORS und Datenbank |
| `Migrations/` | Änderungen an der Datenbankstruktur (automatisch generiert) |
| `tasks.db` | SQLite-Datenbankdatei (wird automatisch erstellt) |

---

## API-Endpunkte

| Method | URL | Was macht er? |
|--------|-----|---------------|
| GET | /api/tasks | Alle Aufgaben laden |
| GET | /api/tasks/{id} | Eine Aufgabe laden |
| POST | /api/tasks | Neue Aufgabe erstellen |
| PUT | /api/tasks/{id} | Aufgabe bearbeiten |
| PATCH | /api/tasks/{id}/status | Nur Status ändern |
| DELETE | /api/tasks/{id} | Aufgabe löschen |

---

## Wie läuft eine Aktion ab? (Beispiel: Aufgabe löschen)

```
1. Benutzer klickt "Löschen" in dashboard.html
2. (click)="deleteTask(task)" → ruft Methode in dashboard.ts auf
3. dashboard.ts → ruft taskService.deleteTask(id) auf
4. task.service.ts → sendet DELETE http://localhost:5178/api/tasks/3
5. TaskController.cs empfängt die Anfrage → löscht aus DB → gibt 204 zurück
6. dashboard.ts → entfernt die Aufgabe aus dem Array tasks[]
7. Angular aktualisiert die Tabelle automatisch
```

---

## Starten

```bash
# Frontend (im Ordner AufgabenverwaltungFront - Kopie)
npm start

# Backend (im Ordner TaskManagerApi)
dotnet run
```

Frontend läuft auf: http://localhost:4200
Backend läuft auf: http://localhost:5178

Login: **admin / admin**

---

## Datenmodell (TaskItem)

```typescript
{
  id: number           // automatisch von DB vergeben
  title: string        // Titel der Aufgabe
  description: string  // Beschreibung
  priority: string     // "Niedrig" | "Mittel" | "Hoch"
  deadline: string     // Datum + Uhrzeit
  status: string       // "Offen" | "In Bearbeitung" | "Erledigt"
  terminDay: string    // Termindatum
  category: string     // "Arbeit" | "Privat" | "Dringend"
}
```

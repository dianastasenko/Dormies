# Deploying Dormies to Windows Server 2019

These steps are done **on the server**, through Remote Desktop (RDP).
Requirements on the server: Node.js 18 or newer, and MySQL Server 8.x.

Never put real passwords in the repository. The real values live only in a
`.env` file on the server.

## 1. Get the project files

Choose one:

- **With Git** (if Git is installed on the server):
  ```powershell
  cd C:\apps
  git clone https://github.com/dianastasenko/Dormies.git
  cd Dormies
  ```
- **Without Git:** on GitHub, open the repository, click **Code → Download ZIP**,
  and extract it to a folder such as `C:\apps\Dormies`.

Do **not** copy `node_modules` or any local `.env` / `.zip` file to the server.

## 2. Install dependencies

In PowerShell, in the project folder:

```powershell
npm ci
```

`npm ci` installs the exact versions from `package-lock.json`.

## 3. Create the database and tables

Open a MySQL client as an administrator (MySQL Workbench, or MySQL Command Line
Client), then run the schema file:

```powershell
& "C:\Program Files\MySQL\MySQL Server 8.4\bin\mysql.exe" -u root -p -e "source database/schema.sql"
```

(Adjust the path if MySQL is installed elsewhere. You will be asked for the
password. Type it there, never in a file.)

`database/schema.sql` only uses `CREATE ... IF NOT EXISTS`, so it is safe to run
again: it never drops tables or deletes data.

## 4. Create a dedicated database user (recommended)

Instead of using `root`, create a user that can only access the `dormies`
database. In the MySQL client, run the following, replacing the password with a
strong one of your choice:

```sql
CREATE USER IF NOT EXISTS 'dormies_app'@'localhost' IDENTIFIED BY 'choose-a-strong-password';
GRANT SELECT, INSERT, UPDATE, DELETE ON dormies.* TO 'dormies_app'@'localhost';
```

## 5. Create the `.env` file

Copy the template and fill in the real values:

```powershell
Copy-Item .env.example .env
notepad .env
```

| Variable      | Meaning                                 | Example        |
|---------------|-----------------------------------------|----------------|
| `DB_HOST`     | MySQL host                              | `localhost`    |
| `DB_USER`     | MySQL user from step 4                  | `dormies_app`  |
| `DB_PASSWORD` | That user's password                    | *(secret)*     |
| `DB_NAME`     | Database name (must match schema.sql)   | `dormies`      |
| `PORT`        | Port for the server (optional)          | `3000`         |

## 6. Start the server

```powershell
npm start
```

You should see `Dormies Server is running on port 3000`.
Check it in a browser **on the server**:

- http://localhost:3000/ should show `{"message":"Welcome to Dormies API"}`
- http://localhost:3000/api/apartments should show a JSON list (empty `[]` if there is no data yet)

If you get `{"message":"Database error"}`, check the values in `.env` and that
the MySQL service is running.

## 7. Keep it running (optional)

`npm start` stops when you **sign out** of the server or close the window.
Disconnecting from RDP without signing out keeps it running.

For a permanent setup, run it with a process manager such as
[pm2](https://pm2.keymetrics.io/) (`npm install -g pm2`, then
`pm2 start app.js --name dormies`), or as a Windows service (for example with
NSSM). A Windows service usually requires **administrator rights** on the server.

## 8. Access from other computers (optional, requires IT/admin)

By default the API is only reachable from the server itself. To allow other
computers to reach it, an administrator must allow inbound TCP traffic on the
chosen port (default 3000) in Windows Firewall, and the college network must
allow it. Ask college IT before opening any port.

## Updating the server later

```powershell
cd C:\apps\Dormies
git pull          # or download the new ZIP again (keep your .env!)
npm ci
# restart the server (Ctrl+C then npm start, or: pm2 restart dormies)
```

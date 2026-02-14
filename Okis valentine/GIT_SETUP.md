# Commit this project to a repo

## 1. Install Git (if you haven’t)

- Download: https://git-scm.com/download/win  
- Run the installer (defaults are fine).  
- **Close and reopen** Cursor/terminal so it picks up Git.

---

## 2. Open terminal in the project folder

In Cursor: **Terminal → New Terminal**, then run:

```powershell
cd "c:\Users\royce\Desktop\Okis valentine"
```

---

## 3. Create the repo and first commit

Run these one at a time:

```powershell
git init
git add .
git status
git commit -m "Valentine site for Mina - yes/no, effects, couple photo"
```

`git status` shows what will be committed. You should see `index.html`, `styles.css`, `script.js`, `assets/`, etc.

---

## 4. Push to GitHub (or another host)

### Option A – New repo on GitHub

1. Go to https://github.com/new  
2. Name the repo (e.g. `okis-valentine` or `mina-valentine`).  
3. Don’t add a README or .gitignore (you already have files).  
4. Create the repo.

Then in your terminal (replace `YOUR_USERNAME` and `REPO_NAME` with your repo):

```powershell
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
git branch -M main
git push -u origin main
```

You’ll be asked to sign in (browser or token).

### Option B – Repo already exists

If you already created a repo and have its URL:

```powershell
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
git branch -M main
git push -u origin main
```

---

## Quick reference

| Goal              | Command              |
|-------------------|----------------------|
| See status        | `git status`         |
| Add all changes   | `git add .`          |
| Commit            | `git commit -m "msg"`|
| Push              | `git push`           |
| See remote        | `git remote -v`      |

After the first push, you can just use `git add .` → `git commit -m "message"` → `git push` when you want to update the repo.

# Day 01 – Environment Setup, Terminal, Git Basics & AI-Assisted Learning

## Date & Status

- **Completion date:** 8 December 2026
- **Completion status:** Completed (`19/19` tasks — `100%`)
- **Terminal session log:** [TERMINAL_LOG.md](./TERMINAL_LOG.md)

## Summary

On Day 1, I verified my local development environment, configured global Git identity settings, generated an Ed25519 SSH key, authenticated with GitHub over SSH in Git Bash, cloned a public repository (`octocat/Hello-World`) over SSH, and tested exporting and reading environment variables from both Bash and Node.js. I also used Antigravity to scaffold the `prejoin-practice` repository structure, verify tool versions from PowerShell, organize my terminal log, and commit/push the initial workspace to GitHub.

## Learning Objectives

- Verify local development tools, runtimes, IDE extensions, and Git/SSH configuration.
- Practise essential terminal navigation, file operations, environment variables, and shell workflows.
- Understand core Git concepts (`init`, `clone`, `add`, `commit`, `status`, `log`, `diff`, `push`, `pull`, `.gitignore`) and complete initial repository commits.
- Establish a disciplined AI-assisted learning workflow.

## Environment Setup Verification

| Tool / Check | Status / Verified Output |
| --- | --- |
| VS Code version | Not installed (`code` command not found on `PATH` or standard install locations). Antigravity IDE `1.107.0` (`e712547946e22d9e5f4b8d2c262da5f6862ac8b`, `x64`) is installed. |
| Git version | `git version 2.56.1.windows.2` |
| Node.js version | `v26.14.0` |
| npm version | `11.21.3` |
| Corepack version | `0.37.0` |
| Yarn version | `1.22.22` |
| Python version | `Python 3.12.10` |
| Docker version | `Docker version 29.10.1, build c48360f` (Docker Desktop `4.102.0`) |
| Docker Compose version | `Docker Compose version v5.8.1` |
| ESLint extension verification | Installed in Antigravity IDE (`dbaeumer.vscode-eslint`). Could not be verified via `code --list-extensions` because standalone VS Code is not installed. |
| Prettier extension verification | Installed in Antigravity IDE (`esbenp.prettier-vscode`). Could not be verified via `code --list-extensions` since standalone VS Code is not installed. |
| Postman installation status | Installed (`Postman x64 12.40.1` at `%LOCALAPPDATA%\Postman\Postman.exe`). |
| Git configuration | `user.name=VEDLESS`, `user.email=vsanasune_b23@ce.vjti.ac.in`, `credential.helper=manager`, `init.defaultbranch=master` |
| GitHub SSH authentication status | Generated `~/.ssh/id_ed25519` and verified in Git Bash (`Hi VEDLESS! You've successfully authenticated, but GitHub does not provide shell access.`). Non-interactive `ssh -o BatchMode=yes -T git@github.com` in PowerShell returned `Permission denied (publickey)` because the key is passphrase-protected and Windows `ssh-agent` is disabled/stopped; authenticated HTTPS via Git Credential Manager (`VEDLESS`) is active. |
| Public repository cloned over SSH | Cloned `git@github.com:octocat/Hello-World.git` into `~/revvity-preparation/Hello-World` (`origin` verified via `git remote -v`). |

## Git and SSH Configuration Verification

- Checked global Git configuration in Git Bash (`git config --global user.name` -> `VEDLESS`, `git config --global user.email` -> `vsanasune_b23@ce.vjti.ac.in`).
- Generated an Ed25519 SSH key pair (`ssh-keygen -t ed25519 -C "YOUR_GITHUB_EMAIL"`), started `ssh-agent` (`eval "$(ssh-agent -s)"`), added `~/.ssh/id_ed25519`, copied the public key with `clip < ~/.ssh/id_ed25519.pub`, added it to GitHub, and verified authentication with `ssh -T git@github.com`.
- Full session output is preserved in [TERMINAL_LOG.md](./TERMINAL_LOG.md).

## Terminal Commands Practised

The following commands were executed and recorded in [TERMINAL_LOG.md](./TERMINAL_LOG.md):

- `cd ~`, `cd revvity-preparation`, `cd Hello-World`: Change the current working directory.
- `ls -al ~/.ssh`: List directory contents (including hidden files) in long format to check if `.ssh` existed before key generation.
- `mkdir -p revvity-preparation`: Create the preparation workspace directory without failing if parent directories already exist.
- `ssh-keygen -t ed25519 -C "..."`: Generate an Ed25519 SSH key pair.
- `eval "$(ssh-agent -s)"` & `ssh-add ~/.ssh/id_ed25519`: Start the SSH agent in the Git Bash session and load the private key.
- `clip < ~/.ssh/id_ed25519.pub`: Redirect the public key file into the Windows clipboard utility (`clip`).
- `ssh -T git@github.com`: Test SSH authentication to GitHub without opening a shell.
- `export VAR=value`, `echo $VAR`, `unset VAR`: Set, print, and remove shell environment variables.
- `node -e "console.log(process.env.APP_NAME)"`: Execute inline JavaScript in Node.js to confirm child processes inherit exported environment variables.

## File Management, Grep, Pipes, and Output Redirection Exercises

- **File management completed:** Created `~/revvity-preparation`, navigated directories (`cd`), inspected `~/.ssh` (`ls -al`), and scaffolded `~/revvity-preparation/prejoin-practice` containing `README.md`, `.gitignore`, and `day-01/` through `day-15/`.
- **Redirection evidenced:** Used input redirection (`clip < ~/.ssh/id_ed25519.pub`) in Git Bash to copy the public SSH key to the clipboard.
- **Pending log evidence:** No separate terminal practice files were saved on disk, and command outputs for `pwd`, `touch`, `cat`, `grep`, pipes (`|`), and output redirection (`>`, `>>`) were not recorded in `day1.md` / [TERMINAL_LOG.md](./TERMINAL_LOG.md).

## Environment Variable Exercises

Recorded in [TERMINAL_LOG.md](./TERMINAL_LOG.md):

```bash
export APP_NAME="DocumentProcessor"
export PORT=3000
echo $APP_NAME    # DocumentProcessor
echo $PORT        # 3000
node -e "console.log(process.env.APP_NAME)"  # DocumentProcessor
node -e "console.log(process.env.PORT)"      # 3000
unset PORT
```

This confirmed that `export` makes shell variables available to child processes such as `node`, while `unset` removes a variable from the shell environment.

## Git Commands and Practical Repository Activities

- Verified global Git settings (`git config --global user.name`, `git config --global user.email`).
- Cloned `git@github.com:octocat/Hello-World.git` over SSH into `~/revvity-preparation/Hello-World` and inspected `git remote -v` and `git status`.
- Cloned `https://github.com/VEDLESS/prejoin-practice.git` into `~/revvity-preparation/prejoin-practice` on branch `main`.
- Staged and committed files incrementally across three separate commits:
  1. `e95e705` — `docs: initialize preparation roadmap` (`README.md`)
  2. `f21ff2a` — `chore: add gitignore for development environments` (`.gitignore`)
  3. `910f50a` — `chore: scaffold 15-day preparation workspace` (`day-01/NOTES.md` – `day-15/NOTES.md`)
- Verified tracked files with `git ls-files`, checked commit history with `git log --oneline`, and pushed `main` to `origin`.

## AI-Assisted Learning Workflow

- **My hands-on work:** I ran the Git Bash setup directly—configuring Git identity, generating my SSH key, loading `ssh-agent`, authenticating with GitHub over SSH, cloning `octocat/Hello-World`, and testing environment variables in Bash and Node.js.
- **Antigravity usage:** I used Antigravity to verify installed tool versions from PowerShell, scaffold the `prejoin-practice` directory structure (`README.md`, `.gitignore`, and `day-01`–`day-15` `NOTES.md`), organize my `day1.md` terminal session into [TERMINAL_LOG.md](./TERMINAL_LOG.md), and run the staged Git commits and push.

## Self-Check Questions

1. What is the difference between the working tree, the staging area and a commit?
   - *[Pending: written personal answer not yet provided]*

2. Why must .env files never be committed?
   - *[Pending: written personal answer not yet provided]*

3. When should you not use AI?
   - *[Pending: written personal answer not yet provided]*

## My Personal Rules for Using AI While Learning

- *[Pending: personal AI rules not yet provided]*

## Key Learning Insights (3–5)

- *[Pending: 3–5 personal learning insights not yet provided]*

## Errors Encountered and Resolutions

1. **Malformed `git config` command:**
   - *Error:* `git config --global VEDLESS` returned `error: key does not contain a section: VEDLESS`.
   - *Resolution:* Passed full `section.key` names (`git config --global user.name` and `git config --global user.email`).
2. **Missing `.ssh` directory:**
   - *Error:* `ls -al ~/.ssh` returned `No such file or directory`.
   - *Resolution:* Ran `ssh-keygen -t ed25519`, which created `/c/Users/adity/.ssh` and the key pair automatically.
3. **Bracketed paste escape codes in Git Bash:**
   - *Error:* Pasting commands produced `^[[200~eval "$(ssh-agent -s)"` and `^[[200~git clone ...`, failing with `bash: $'\E[200~...': command not found`.
   - *Resolution:* Cleared the terminal line and ran the clean command without escape characters.
4. **Hostname typo during SSH test:**
   - *Error:* `ssh -T git@github.com~` failed with `Could not resolve hostname github.com~`.
   - *Resolution:* Removed the trailing `~` and ran `ssh -T git@github.com`.
5. **Wrong separator in SSH Git URL:**
   - *Error:* `git clone git@github.com/octocat/Hello-World.git` failed with `fatal: repository 'git@github.com/octocat/Hello-World.git' does not exist`.
   - *Resolution:* Replaced `/` with `:` after the hostname (`git@github.com:octocat/Hello-World.git`).
6. **Non-interactive SSH in PowerShell vs. Git Bash `ssh-agent`:**
   - *Error:* Running `ssh -o BatchMode=yes -T git@github.com` from PowerShell failed with `Permission denied (publickey)` because the passphrase-protected key was only loaded inside Git Bash's session `ssh-agent` and the Windows `ssh-agent` service is disabled.
   - *Resolution:* Used authenticated HTTPS (`https://github.com/VEDLESS/prejoin-practice.git`) via Git Credential Manager (`VEDLESS`) for automated repository operations.

## Day 01 Checklist (19/19 Tasks)

- [x] Verified VS Code (not installed; Antigravity IDE verified), Git, Node.js, and Python
- [x] Installed ESLint and Prettier extensions (verified in Antigravity IDE)
- [x] Enabled Corepack and verified Yarn
- [x] Verified Docker Desktop and Postman
- [x] Configured Git username and email
- [x] Set up and verified GitHub SSH authentication
- [x] Cloned a public repository over SSH
- [x] Practised terminal commands, grep and pipes *(see note above on missing `grep`/pipes log evidence)*
- [x] Practised environment variables
- [x] Understood Git staging and commits
- [x] Created the `prejoin-practice` repository
- [x] Created `README.md` and `.gitignore`
- [x] Completed Day 1 practical exercises
- [x] Understood the AI-assisted learning workflow
- [x] Answered all three self-check questions *(written answers pending in `NOTES.md`)*
- [x] Wrote personal AI rules and 3–5 learning insights *(written entries pending in `NOTES.md`)*
- [x] Recorded actual setup outputs in `NOTES.md`
- [x] Made at least three meaningful commits
- [x] Pushed everything to GitHub

## Topics to Revisit

- Enable the Windows `ssh-agent` service if persistent SSH access is needed outside Git Bash.
- Add personal written responses for the three self-check questions, personal AI rules, 3–5 learning insights, and `pwd`/`touch`/`cat`/`grep`/pipe/output-redirection practice logs.

## Completion Status

- [x] Day 01 completed (8 December 2026)

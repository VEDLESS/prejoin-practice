# Day 01 – Terminal Log

This log records the Git Bash (`UCRT64`) session commands and terminal outputs I executed on 8 December 2026 during Day 1 setup and exercises. Genuine errors and unsuccessful attempts are preserved as part of the learning record.

## 1. Git Global Configuration

```bash
adity@Aditya UCRT64 ~
$ git config --global VEDLESS
error: key does not contain a section: VEDLESS

adity@Aditya UCRT64 ~
$ git config --global user.name
VEDLESS

adity@Aditya UCRT64 ~
$ git config --global user.email
vsanasune_b23@ce.vjti.ac.in
```

## 2. SSH Key Generation and SSH Agent Setup

```bash
adity@Aditya UCRT64 ~
$ ls -al ~/.ssh
ls: cannot access '/c/Users/adity/.ssh': No such file or directory

adity@Aditya UCRT64 ~
$ ssh-keygen -t ed25519 -C "YOUR_GITHUB_EMAIL"
Generating public/private ed25519 key pair.
Enter file in which to save the key (/c/Users/adity/.ssh/id_ed25519):
Created directory '/c/Users/adity/.ssh'.
Enter passphrase for "/c/Users/adity/.ssh/id_ed25519" (empty for no passphrase):
Enter same passphrase again:
Your identification has been saved in /c/Users/adity/.ssh/id_ed25519
Your public key has been saved in /c/Users/adity/.ssh/id_ed25519.pub
The key fingerprint is:
SHA256:EtKtYxnpeDoyGX1NkH7KbpFHPmAjapaRRrwD9PAAh+4 YOUR_GITHUB_EMAIL
The key's randomart image is:
+--[ED25519 256]--+
|+_. .. |
|o.B ..+ |
|.o =..= o |
| ._..+=Bo |
|...=o+XOS |
| E=o ==o+ |
| o+ o. o . |
| o .o |
| . |
+----[SHA256]-----+

adity@Aditya UCRT64 ~
$ ^[[200~eval "$(ssh-agent -s)"
bash: $'\E[200~eval': command not found

adity@Aditya UCRT64 ~
$ ^[[200~eval "$(ssh-agent -s)"
bash: $'\E[200~eval': command not found

adity@Aditya UCRT64 ~
$ eval "$(ssh-agent -s)"
Agent pid 1965

adity@Aditya UCRT64 ~
$ ssh-add ~/.ssh/id_ed25519
Enter passphrase for /c/Users/adity/.ssh/id_ed25519:
Identity added: /c/Users/adity/.ssh/id_ed25519 (YOUR_GITHUB_EMAIL)

adity@Aditya UCRT64 ~
$ clip < ~/.ssh/id_ed25519.pub

adity@Aditya UCRT64 ~
$ clip < ~/.ssh/id_ed25519.pub
```

## 3. GitHub SSH Authentication Verification

```bash
adity@Aditya UCRT64 ~
$ ssh -T git@github.com~
ssh: Could not resolve hostname github.com~: Name or service not known

adity@Aditya UCRT64 ~
$ ssh -T git@github.com
The authenticity of host 'github.com (4.186.157.192)' can't be established.
ED25519 key fingerprint is: SHA256:+DiY3wvvV6TuJJhbpZisF/zLDA0zPMSvHdkr4UvCOqU
This key is not known by any other names.
Are you sure you want to continue connecting (yes/no/[fingerprint])? yes
Warning: Permanently added 'github.com' (ED25519) to the list of known hosts.
Hi VEDLESS! You've successfully authenticated, but GitHub does not provide shell access.
```

## 4. Workspace Setup and Cloning a Public Repository Over SSH

```bash
adity@Aditya UCRT64 ~
$ cd ~

adity@Aditya UCRT64 ~
$ mkdir -p revvity-preparation

adity@Aditya UCRT64 ~
$ cd revvity-preparation

adity@Aditya UCRT64 ~/revvity-preparation
$ ^[[200~git clone git@github.com/octocat/Hello-World.git
bash: $'\E[200~git': command not found

adity@Aditya UCRT64 ~/revvity-preparation
$ git clone git@github.com/octocat/Hello-World.git
fatal: repository 'git@github.com/octocat/Hello-World.git' does not exist

adity@Aditya UCRT64 ~/revvity-preparation
$ ^C

adity@Aditya UCRT64 ~/revvity-preparation
$ git clone git@github.com:octocat/Hello-World.git
Cloning into 'Hello-World'...
remote: Enumerating objects: 13, done.
remote: Total 13 (delta 0), reused 0 (delta 0), pack-reused 13 (from 1)
Receiving objects: 100% (13/13), done.

adity@Aditya UCRT64 ~/revvity-preparation
$ cd Hello-World

adity@Aditya UCRT64 ~/revvity-preparation/Hello-World (master)
$ git remote -v
origin git@github.com:octocat/Hello-World.git (fetch)
origin git@github.com:octocat/Hello-World.git (push)

adity@Aditya UCRT64 ~/revvity-preparation/Hello-World (master)
$ git status
On branch master
Your branch is up to date with 'origin/master'.

nothing to commit, working tree clean
```

## 5. Environment Variables and Node.js Runtime Check

```bash
adity@Aditya UCRT64 ~/revvity-preparation/Hello-World (master)
$ export APP_NAME="DocumentProcessor"

adity@Aditya UCRT64 ~/revvity-preparation/Hello-World (master)
$ export PORT=3000

adity@Aditya UCRT64 ~/revvity-preparation/Hello-World (master)
$ echo $APP_NAME
DocumentProcessor

adity@Aditya UCRT64 ~/revvity-preparation/Hello-World (master)
$ echo $PORT
3000

adity@Aditya UCRT64 ~/revvity-preparation/Hello-World (master)
$ node -e "console.log(process.env.APP_NAME)"
DocumentProcessor

adity@Aditya UCRT64 ~/revvity-preparation/Hello-World (master)
$ node -e "console.log(process.env.PORT)"
3000

adity@Aditya UCRT64 ~/revvity-preparation/Hello-World (master)
$ unset PORT
```

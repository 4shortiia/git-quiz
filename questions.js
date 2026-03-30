const ALL_QUESTIONS = [
  /* EASY */
  {
    diff: 'easy',
    q: 'What command initializes a new Git repository?',
    opts: ['git start', 'git init', 'git new', 'git create'],
    ans: 1,
    exp: '`git init` creates a new `.git` directory in your project, starting a brand-new repository.'
  },
  {
    diff: 'easy',
    q: 'Which command stages all changes in the current directory?',
    opts: ['git commit -m', 'git push', 'git add .', 'git status'],
    ans: 2,
    exp: '`git add .` stages every modified and new file in the working directory.'
  },
  {
    diff: 'easy',
    q: 'How do you check the status of your working tree?',
    opts: ['git log', 'git diff', 'git check', 'git status'],
    ans: 3,
    exp: '`git status` shows tracked/untracked changes and which branch you are on.'
  },
  {
    diff: 'easy',
    q: 'What does `git clone <url>` do?',
    opts: [
      'Creates a new empty repo',
      'Copies a remote repo to your machine',
      'Merges two branches',
      'Deletes a remote branch'
    ],
    ans: 1,
    exp: '`git clone` downloads a full copy of the repository, including all history.'
  },
  {
    diff: 'easy',
    q: 'Which command shows the commit history?',
    opts: ['git show', 'git history', 'git log', 'git diff'],
    ans: 2,
    exp: '`git log` lists commits in reverse chronological order with author, date, and message.'
  },
  {
    diff: 'easy',
    q: 'On GitHub, a **Pull Request** is used to:',
    opts: [
      'Download changes from a remote',
      'Propose merging changes into another branch',
      'Push local commits',
      'Delete a repository'
    ],
    ans: 1,
    exp: 'A Pull Request asks maintainers to review and merge your branch into a target branch.'
  },
  {
    diff: 'easy',
    q: 'Which file tells Git which files to ignore?',
    opts: ['.gitconfig', '.gitignore', '.gitattributes', '.gitkeep'],
    ans: 1,
    exp: '`.gitignore` contains patterns; matching files are not tracked by Git.'
  },
  {
    diff: 'easy',
    q: 'What command creates a new branch called `feature`?',
    opts: ['git new feature', 'git branch feature', 'git checkout feature', 'git switch feature'],
    ans: 1,
    exp: '`git branch <name>` creates a new branch without switching to it.'
  },
  {
    diff: 'easy',
    q: 'How do you push your local commits to the remote repository?',
    opts: ['git upload', 'git send', 'git push', 'git export'],
    ans: 2,
    exp: '`git push` uploads your local branch commits to the corresponding remote branch.'
  },
  {
    diff: 'easy',
    q: 'What does a **commit** represent in Git?',
    opts: [
      'A live sync of your files to the server',
      'A snapshot of your staged changes saved to history',
      'A request to merge code',
      'A copy of the entire repository'
    ],
    ans: 1,
    exp: 'A commit is a permanent snapshot of staged changes, stored with a unique hash in the history.'
  },
  /* MEDIUM */
  {
    diff: 'medium',
    q: 'What does `git stash` do?',
    opts: [
      'Permanently deletes uncommitted changes',
      'Saves uncommitted changes temporarily and cleans the working directory',
      'Pushes changes to a stash branch on GitHub',
      'Merges the stash into main'
    ],
    ans: 1,
    exp: '`git stash` shelves your work so you can switch context; restore later with `git stash pop`.'
  },
  {
    diff: 'medium',
    q: 'What is a "detached HEAD" state?',
    opts: [
      'The HEAD points to a branch name',
      'HEAD points directly to a commit, not a branch',
      'The repository has no commits',
      'The remote and local are out of sync'
    ],
    ans: 1,
    exp: 'Detached HEAD means you checked out a commit hash instead of a branch; new commits won\'t belong to any branch.'
  },
  {
    diff: 'medium',
    q: 'Which command rewrites your local commits on top of another branch\'s tip?',
    opts: ['git merge', 'git rebase', 'git cherry-pick', 'git reset'],
    ans: 1,
    exp: '`git rebase` moves or replays commits onto a new base, creating a cleaner linear history.'
  },
  {
    diff: 'medium',
    q: 'What does `git fetch` do compared to `git pull`?',
    opts: [
      'They are identical',
      'fetch downloads changes without merging; pull downloads and merges',
      'fetch only works with GitHub, pull works with any remote',
      'pull is faster than fetch'
    ],
    ans: 1,
    exp: '`git fetch` updates remote-tracking branches; `git pull` = `git fetch` + `git merge`.'
  },
  {
    diff: 'medium',
    q: 'What does `git reset --hard HEAD~1` do?',
    opts: [
      'Undoes the last commit, keeping changes staged',
      'Undoes the last commit AND discards all changes',
      'Creates a new commit that reverts the last one',
      'Moves HEAD one commit forward'
    ],
    ans: 1,
    exp: '`--hard` discards both the commit and any working directory changes. Use with caution!'
  },
  {
    diff: 'medium',
    q: 'On GitHub, what is a **Fork**?',
    opts: [
      'A new branch inside the same repo',
      'A personal copy of another\'s repo under your account',
      'A tag marking a release',
      'A protected branch rule'
    ],
    ans: 1,
    exp: 'Forking copies a repo to your GitHub account, letting you experiment freely before opening a PR.'
  },
  {
    diff: 'medium',
    q: 'Which flag creates and switches to a new branch in one command?',
    opts: ['git branch -m', 'git checkout -b', 'git switch --new', 'Both B and C'],
    ans: 3,
    exp: 'Both `git checkout -b <branch>` and `git switch -c <branch>` create and switch in one step.'
  },
  {
    diff: 'medium',
    q: 'What does `git tag v1.0` do?',
    opts: [
      'Creates a new branch named v1.0',
      'Marks the current commit with the label v1.0',
      'Pushes version 1.0 to GitHub',
      'Renames the repo to v1.0'
    ],
    ans: 1,
    exp: 'Tags mark specific commits — typically used for releases. Use `git push --tags` to share them.'
  },
  {
    diff: 'medium',
    q: 'What is the purpose of `git remote -v`?',
    opts: [
      'Creates a verbose commit message',
      'Lists all configured remotes with their URLs',
      'Shows all remote branches',
      'Deletes a remote connection'
    ],
    ans: 1,
    exp: '`git remote -v` prints the name and URL of each remote (fetch and push) currently configured.'
  },
  /* HARD */
  {
    diff: 'hard',
    q: 'You need to apply a single commit from another branch without merging it. Which command do you use?',
    opts: ['git merge --squash', 'git rebase -i', 'git cherry-pick <hash>', 'git apply'],
    ans: 2,
    exp: '`git cherry-pick <hash>` applies the changes from that specific commit to your current branch.'
  },
  {
    diff: 'hard',
    q: 'What does `git bisect` help you do?',
    opts: [
      'Split a large commit into smaller ones',
      'Binary-search through commit history to find a regression',
      'Merge two diverged branches',
      'Compare two remote branches'
    ],
    ans: 1,
    exp: '`git bisect` automates a binary search: mark good/bad commits and Git narrows down the one that introduced a bug.'
  },
  {
    diff: 'hard',
    q: 'What is the difference between `git revert` and `git reset`?',
    opts: [
      'revert removes commits; reset creates a new commit',
      'revert creates a new commit undoing changes; reset moves the branch pointer back',
      'They are the same command with different aliases',
      'reset is only for staged files; revert is for commits'
    ],
    ans: 1,
    exp: '`git revert` is safe for shared history (adds a new commit). `git reset` rewrites history — risky on shared branches.'
  },
  {
    diff: 'hard',
    q: 'In GitHub Actions, what triggers a workflow defined with `on: pull_request`?',
    opts: [
      'Only when a PR is merged',
      'When a PR is opened, synchronized, or reopened',
      'When any push happens to any branch',
      'Only on the default branch'
    ],
    ans: 1,
    exp: 'By default, `on: pull_request` fires on `opened`, `synchronize` (new push to the PR), and `reopened` events.'
  },
  {
    diff: 'hard',
    q: 'What does `git reflog` show that `git log` does not?',
    opts: [
      'Remote commit history',
      'Every movement of HEAD, including resets and rebases',
      'Diff of each commit',
      'Stash history only'
    ],
    ans: 1,
    exp: '`git reflog` records every place HEAD has pointed — a safety net to recover "lost" commits after resets or rebases.'
  },
  {
    diff: 'hard',
    q: 'What does `git rebase -i HEAD~3` allow you to do?',
    opts: [
      'Merge the last 3 branches interactively',
      'Interactively edit, squash, reorder, or drop the last 3 commits',
      'Reset the last 3 commits with a prompt',
      'View an interactive diff of the last 3 commits'
    ],
    ans: 1,
    exp: 'Interactive rebase (`-i`) opens an editor where you can squash, reword, reorder, or drop commits before replaying them.'
  },
];

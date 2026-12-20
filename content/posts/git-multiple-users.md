---
title: "Convenient way to manage multiple accounts in git"
date: 2026-12-20
tags: ["git"]
---

Sometimes you need to have different authors for different repos, e.g. for personal and school projects.
The problem is when they're on the same computer, so nothing protects you from accidentally commiting from the wrong account.

I thought git had no good mechanisms - you either had to have a default `user.name` and `user.email` and not forget to change it locally for repos you need to, or you had `git config user.name NAME` and `git config user.email EMAIL` on every repo you cloned to work on. Particularly annoying to have to find the right no-reply email address to be consistent.

Turns out git can solve this by editing `.gitconfig`:

1. Remove global user info

	Change

	```systemd
	[user]
		name = TEXT
		email = addr@example.com
	```
	to

	```systemd
	[user]
		useConfigOnly = true
	```
2. Add the alias commands:

	```systemd
	[alias]
		as-petr = "!git config user.name PetrLaskevic && git config user.email 139137582+PetrLaskevic@users.noreply.github.com"
		as-anotheraccount  = "!git config user.name somealterego && git config user.email somealterego@example.com"
	```

Then after cloning, you'll want to commit and git will show the "Please tell me who you are." message, asking you to set `user.name` and `user.email`, so you run

```
git as-petr
```

or 

```
git as-anotheraccount
```

And run the commit command again.

Voilà!
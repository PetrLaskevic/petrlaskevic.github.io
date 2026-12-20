---
title: "Terminal based editors for git in CLI"
date: 2026-12-20
tags: ["git"]
---

I like VS Code and for most work use its git integration. But for more complicated tasks, like squashing commits, I like to use the git from the command line. 

I stay in VS Code's Terminal and want the editor to be there as well. I don't want another tab opening just to write `fixup`, or `squash` or reorder two lines, or to write a commit message, since that is often related to files I do have open in tabs.

Another requirement are familiar keybindings, I don't want to remember if I am in the console or not, so `ctrl c`, `ctrl x`, `ctrl v`, and `ctrl s` are perfect.

Lastly, even in terminal, it is nice to have mouse support.

On Linux I've been using the [micro](https://github.com/micro-editor/micro) editor inside VS Code.
On Windows, I've been wanting the same.

Turns out new open-source [edit](https://github.com/microsoft/edit) editor by Microsoft has these keybindings.

![alt text](image.png)

There are some small caveats like `ctrl backspace` not working correctly in VS Code's terminal (instead of deleting word it somehow resets the editor so it doesn't know about any opened file?, can't write there either) and some keyboard shortcuts clashing with VS Code, but it is pretty close so far.

Set it in `.gitconfig` like so:

```ini
[core]
	editor = edit
```

(before I used VS Code for this as well, and the config was:
`editor = \"C:\\Users\\Andrey\\AppData\\Local\\Programs\\Microsoft VS Code\\bin\\code\" --wait`
)

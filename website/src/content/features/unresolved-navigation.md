---
title: Unresolved navigation
summary: Jump between the unresolved conversations of a diff from the keyboard.
group: Reviewing code
appearsIn: Files changed
order: 3
lede: In the Files changed tab of a pull request, Shift+J jumps to the next unresolved review conversation and Shift+K to the previous one. No more scrolling through a long diff to find what still waits on an answer.
---

## How it moves

- Shift+J goes to the next unresolved conversation, Shift+K to the previous one. Past the last one, it starts over from the first.
- The first jump starts from the middle of the screen; the next ones step from the conversation it landed on.
- Resolved conversations are skipped, collapsed unresolved ones are not.
- The shortcuts do nothing while you type in a comment or a search field.

## Settings

<div class="panel settings">
	<div><span style="font-weight: 600">Turn off</span><span>Options › Features › unresolved-navigation</span></div>
</div>

## Good to know

- Works on GitHub's new Files changed page. The Overview tab already filters the unresolved conversations natively: Comments › Unresolved.
- On a very large pull request, GitHub may not render every file at once: only the conversations already on the page count.
- No token needed.

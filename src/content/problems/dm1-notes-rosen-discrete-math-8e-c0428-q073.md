---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q073"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 73
question_label: "6.1 Exercise 73"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q073.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 442)"
rubric_files: []
has_diagram: false
---

## Problem

Determine the minimum and the maximum number of matches that can be played in a double-elimination tournament with $n$ players, where after each game between two players, the winner goes on and the loser goes on if and only if this is not a second loss.

## Hint

A player is eliminated after two losses. Count the total number of losses at the end of the tournament.

## Solution

Each match gives exactly one loss. At the end, $n-1$ players are eliminated with two losses each, and the champion has either 0 losses (undefeated) or 1 loss. Hence the number of matches is $\boxed{2(n-1)}$ in the minimum case and $2(n-1) + 1 = \boxed{2n - 1}$ in the maximum case.

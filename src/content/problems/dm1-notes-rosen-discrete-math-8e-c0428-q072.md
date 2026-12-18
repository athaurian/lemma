---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q072"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 72
question_label: "6.1 Exercise 72"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q072.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 442)"
rubric_files: []
has_diagram: false
---

## Problem

Determine the number of matches played in a single-elimination tournament with $n$ players, where for each game between two players the winner goes on, but the loser is eliminated.

## Hint

Each match eliminates exactly one player and the tournament ends with one player left.

## Solution

Starting with $n$ players, each match eliminates exactly one player, and the tournament ends when one player remains. Hence $\boxed{n - 1}$ matches are played.

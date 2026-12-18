---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q155"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.3 - Permutations and Combinations"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 28
question_label: "6.3 Exercise 28"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q155.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 459)"
rubric_files: []
has_diagram: false
---

## Problem

Thirteen people on a softball team show up for a game.

a) How many ways are there to choose 10 players to take the field?

b) How many ways are there to assign the 10 positions by selecting players from the 13 people who show up?

c) Of the 13 people who show up, three are women. How many ways are there to choose 10 players to take the field if at least one of these players must be a woman?

## Hint

a) choose 10 of 13; b) assign 10 distinct positions to 10 of 13; c) complement of choosing only men.

## Solution

a) $\binom{13}{10} = \boxed{286}$

b) $P(13,10) = \boxed{1{,}037{,}836{,}800}$

c) $\binom{13}{10} - \binom{10}{10} = 286 - 1 = \boxed{285}$

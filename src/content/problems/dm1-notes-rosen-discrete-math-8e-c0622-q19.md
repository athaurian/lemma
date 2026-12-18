---
id: dm1-notes-rosen-discrete-math-8e-c0622-q19
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0622
question_number: 19
question_label: '19'
points: null
language: en
topics:
- functions-and-sequences
difficulty: 1
question_format: short-answer
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 632)
has_diagram: false
has_illegible: false
references:
  - kind: problem
    id: dm1-notes-rosen-discrete-math-8e-c0622-q04
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0622-q21
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0622-q21
- dm1-notes-rosen-discrete-math-8e-c0622-q20
---

## Problem

19. Which relations in Exercise 4 are asymmetric?

## Hint

Check whether $(a, b)$ and $(b, a)$ can both hold for different people, and whether $(a, a)$ can hold.

## Solution

Only relation a) is asymmetric.

- a) "taller than": if $a$ is taller than $b$, then $b$ is not taller than $a$.
- b) same birthday: $(a, b)$ always comes with $(b, a)$, and $(a, a)$ holds.
- c) same first name: same reasoning as b).
- d) common grandparent: symmetric, and $(a, a)$ holds for anyone with a grandparent.

Relations b), c), and d) contain diagonal pairs, which already rules out asymmetry, since $(a, a) \in R$ implies $(a, a) \notin R$ cannot hold.

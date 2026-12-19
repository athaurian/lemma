---
id: dm1-notes-rosen-discrete-math-8e-c0661-q37
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 37
question_label: Exercise 37
points: null
language: en
topics:
- functions-and-sequences
proposed_topics:
- equivalence-relations
- congruence
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0661-q37.py
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 671 / book p. 648)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q199
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q199
---

## Problem

Give a description of each of the congruence classes modulo 6.

## Hint

Two integers are congruent modulo 6 exactly when they leave the same remainder on division by 6, so there are six classes, one per remainder.

## Solution

For $r = 0, 1, \ldots, 5$, the class $[r]_6$ consists of all integers of the form $6k + r$ with $k \in \mathbb{Z}$, that is, the integers leaving remainder $r$ when divided by 6.

- $[0]_6$: multiples of 6.
- $[1]_6$: integers one more than a multiple of 6.
- $[2]_6$: integers two more than a multiple of 6.
- $[3]_6$: integers three more than a multiple of 6 (the odd multiples of 3).
- $[4]_6$: integers four more than a multiple of 6.
- $[5]_6$: integers five more than a multiple of 6.

These six classes are disjoint and cover all integers.

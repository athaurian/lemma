---
id: dm1-notes-rosen-discrete-math-8e-c0661-q35
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0661
question_number: 35
question_label: Exercise 35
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
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0661-q35.py
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 671 / book p. 648)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q197
also_appeared_in:
- dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q197
---

## Problem

What is the congruence class $[n]_5$ (that is, the equivalence class of $n$ with respect to congruence modulo 5) when $n$ is

a) 2?

b) 3?

c) 6?

d) $-3$?

## Hint

$[n]_5$ is the set of integers with the same remainder as $n$ when divided by 5. Reduce each $n$ modulo 5 first.

## Solution

$[n]_5 = \{5k + n \mid k \in \mathbb{Z}\}$, and $n$ may be replaced by its remainder modulo 5.

a) $[2]_5 = \boxed{\{\ldots, -8, -3, 2, 7, 12, \ldots\}}$

b) $[3]_5 = \boxed{\{\ldots, -7, -2, 3, 8, 13, \ldots\}}$

c) $6 \equiv 1 \pmod 5$, so $[6]_5 = [1]_5 = \boxed{\{\ldots, -9, -4, 1, 6, 11, \ldots\}}$

d) $-3 \equiv 2 \pmod 5$, so $[-3]_5 = [2]_5 = \boxed{\{\ldots, -8, -3, 2, 7, 12, \ldots\}}$

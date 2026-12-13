---
id: dm1-notes-rosen-discrete-math-8e-c0144-q042
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.1 Exercises (Sets)
paper_slug: rosen-dm-8e-s2.1
question_number: 42
question_label: '42'
points: null
language: en
topics:
- sets
difficulty: 2
question_format: open
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 156)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0144-q041
---

## Problem

42. Explain why $(A \times B) \times (C \times D)$ and $A \times (B \times C) \times D$ are not the same.

## Hint

Write out one element of each and compare the nesting of the parentheses.

## Solution

An element of $(A \times B) \times (C \times D)$ is a pair of pairs, $((a, b), (c, d))$. Regrouping the coordinates, $A \times (B \times C) \times D$ consists of elements of the form $((a, (b, c)), d)$ (with $a \in A$, $b \in B$, $c \in C$, $d \in D$).

The two differ in nesting: $((a, b), (c, d))$ has two coordinates, each a pair, whereas $((a, (b, c)), d)$ has a pair $((a, (b, c)))$ and a single element $d$. For concrete sets (e.g. $A = B = C = D = \{0\}$) the elements are $((0, 0), (0, 0))$ and $((0, (0, 0)), 0)$, which are different objects. As in Exercise 41, the sets are in bijection but not equal.

---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q173"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.3 - Permutations and Combinations"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 46
question_label: "6.3 Exercise 46"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q173.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 459)"
rubric_files: []
has_diagram: false
---

## Problem

How many ways are there for a horse race with four horses to finish if ties are possible? [Note: Any number of the four horses may tie.]

## Hint

Count ordered partitions: groupings by finishing time, ordered from fastest to slowest.

## Solution

Ordered partitions of four horses:
- $4$ groups: $4! = 24$
- $3$ groups (one pair): $\binom{4}{2} \cdot 3! = 36$
- $2$ groups (two pairs): $3 \cdot 2 = 6$; (triple + single): $\binom{4}{3} \cdot 2 = 8$
- $1$ group: $1$
Total $24 + 36 + 6 + 8 + 1 = \boxed{75}$.

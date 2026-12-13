---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q106"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 55
question_label: "55"
points: null
language: "en"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q106.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 168)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

55. Let $A_i$ be the set of all nonempty bit strings (that is, bit strings of length at least one) of length not exceeding $i$. Find

a) $\bigcup_{i=1}^{n} A_i$. $\quad$ b) $\bigcap_{i=1}^{n} A_i$.

## Hint

The sets are nested. $A_1$ consists of the two strings $0$ and $1$; $A_n$ contains every nonempty bit string of length at most $n$.

## Solution

The sets are nested: $A_1 \subseteq A_2 \subseteq \cdots \subseteq A_n$, with $A_i$ = all nonempty bit strings of length $\le i$.

a) $\bigcup_{i=1}^{n} A_i = \boxed{A_n}$: all nonempty bit strings of length at most $n$.

b) $\bigcap_{i=1}^{n} A_i = A_1 = \boxed{\{0, 1\}}$: the nonempty bit strings of length at most 1.

---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q19"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 19
question_label: "2.4 #19"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0194-q19.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 201)"
has_diagram: false
---

## Problem

Suppose that the number of bacteria in a colony triples every hour.

a) Set up a recurrence relation for the number of bacteria after $n$ hours have elapsed.

b) If 100 bacteria are used to begin a new colony, how many bacteria will be in the colony in 10 hours?

## Hint

Tripling each hour is a geometric progression with ratio 3.

## Solution

a) Let $B_n$ be the number of bacteria after $n$ hours. Then $B_n = \boxed{3B_{n-1}}$ for $n \ge 1$, with $B_0 = 100$ in part (b).

b) $B_n = 100 \cdot 3^n$, so $B_{10} = 100 \cdot 3^{10} = 100 \cdot 59049 = \boxed{5{,}904{,}900}$.

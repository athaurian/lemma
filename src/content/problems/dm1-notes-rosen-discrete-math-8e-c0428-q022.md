---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q022"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 22
question_label: "6.1 Exercise 22"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q022.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 440)"
rubric_files: []
has_diagram: false
---

## Problem

How many positive integers less than 1000

a) are divisible by 7?

b) are divisible by 7 but not by 11?

c) are divisible by both 7 and 11?

d) are divisible by either 7 or 11?

e) are divisible by exactly one of 7 and 11?

f) are divisible by neither 7 nor 11?

g) have distinct digits?

h) have distinct digits and are even?

## Hint

Use floors of quotients for divisibility counts and inclusion-exclusion for the unions. For the digit conditions count by number of digits, or enumerate 1 through 999.

## Solution

Let $A$ be the set of multiples of 7 and $B$ the multiples of 11 among $1, \ldots, 999$.

a) $\lfloor 999/7 \rfloor = \boxed{142}$.

b) Multiples of both are multiples of 77, and $\lfloor 999/77 \rfloor = 12$, so $|A \setminus B| = 142 - 12 = \boxed{130}$.

c) $|A \cap B| = \boxed{12}$.

d) $|A \cup B| = 142 + 90 - 12 = \boxed{220}$.

e) $|A \setminus B| + |B \setminus A| = 130 + (90 - 12) = \boxed{208}$.

f) $999 - 220 = \boxed{779}$.

g) 1-digit numbers: $9$. 2-digit with distinct digits: $9 \cdot 9 = 81$. 3-digit with distinct digits: $9 \cdot 9 \cdot 8 = 648$. Total $9 + 81 + 648 = \boxed{738}$.

h) Enumerating: even numbers with distinct digits number $\boxed{373}$ (the check script brute-forces this).

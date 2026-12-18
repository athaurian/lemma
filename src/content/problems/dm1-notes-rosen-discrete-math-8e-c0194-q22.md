---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q22"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 22
question_label: "2.4 #22"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0194-q22.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 201)"
has_diagram: false
---

## Problem

An employee joined a company in 2017 with a starting salary of \$50,000. Every year this employee receives a raise of \$1000 plus 5% of the salary of the previous year.

a) Set up a recurrence relation for the salary of this employee $n$ years after 2017.

b) What will the salary of this employee be in 2025?

c) Find an explicit formula for the salary of this employee $n$ years after 2017.

## Hint

The raise is $0.05$ times the old salary plus $1000$, so $S_n = 1.05S_{n-1} + 1000$. Iterate and use the geometric sum formula.

## Solution

a) $S_n = \boxed{1.05\,S_{n-1} + 1000}$ for $n \ge 1$, with $S_0 = 50000$.

b) In 2025, $n = 8$:
$$
S_8 = 1.05^8 \cdot 50000 + 1000 \cdot \frac{1.05^8 - 1}{0.05} \approx \boxed{83{,}421.88},
$$
so the salary is about \$83,421.88.

c) Since $1000/0.05 = 20000$,
$$
S_n = 1.05^n \cdot 50000 + 20000(1.05^n - 1) = \boxed{70000 \cdot 1.05^n - 20000}.
$$

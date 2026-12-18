---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q18"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 18
question_label: "2.4 #18"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0194-q18.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 201)"
has_diagram: false
---

## Problem

A person deposits \$1000 in an account that yields 9% interest compounded annually.

a) Set up a recurrence relation for the amount in the account at the end of $n$ years.

b) Find an explicit formula for the amount in the account at the end of $n$ years.

c) How much money will the account contain after 100 years?

## Hint

Each year the balance is multiplied by $1 + 0.09 = 1.09$. Iterate the recurrence from the initial deposit.

## Solution

a) Let $A_n$ be the amount at the end of $n$ years. Then $\boxed{A_n = 1.09\,A_{n-1}}$ for $n \ge 1$, with $A_0 = 1000$.

b) Iterating, $A_n = \boxed{1000 \cdot (1.09)^n}$.

c) $A_{100} = 1000 \cdot (1.09)^{100} \approx \boxed{5{,}529{,}040.79}$, so the account contains about \$5,529,041.

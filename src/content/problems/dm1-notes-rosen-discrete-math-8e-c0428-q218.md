---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q218"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.4 - Binomial Coefficients and Identities"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 43
question_label: "6.4 Exercise 43"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
proposed_topics:
  - "binomial-coefficients"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q218.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 468)"
rubric_files: []
has_diagram: false
---

## Problem

Determine a formula involving binomial coefficients for the $n$th term of a sequence if its initial terms are those listed. [Hint: Looking at Pascal's triangle will be helpful. Although infinitely many sequences start with a specified set of terms, each of the following lists is the start of a sequence of the type desired.]

a) $1, 3, 6, 10, 15, 21, 28, 36, 45, 55, 66, \ldots$

b) $1, 4, 10, 20, 35, 56, 84, 120, 165, 220, \ldots$

c) $1, 2, 6, 20, 70, 252, 924, 3432, 12{,}870, 48{,}620, \ldots$

d) $1, 1, 2, 3, 6, 10, 20, 35, 70, 126, \ldots$

e) $1, 1, 1, 3, 1, 5, 15, 35, 1, 9, \ldots$

f) $1, 3, 15, 84, 495, 3003, 18{,}564, 116{,}280, 735{,}471, 4{,}686{,}825, \ldots$

## Hint

Compare each list with a row or diagonal of Pascal's triangle: (a) and (b) are fixed columns, (c) and (f) are diagonals $C(2m,m)$ and $C(3m,m)$, (d) is the middle column, (e) follows the column equal to the largest power of 2 below the row index.

## Solution

a) $a_n = \boxed{\binom{n+1}{2}}$ (triangular numbers)

b) $a_n = \boxed{\binom{n+2}{3}}$ (tetrahedral numbers)

c) $a_n = \boxed{\binom{2n-2}{n-1}}$

d) $a_n = \boxed{\binom{n-1}{\lfloor (n-1)/2 \rfloor}}$

e) $a_n = \boxed{\binom{n-1}{2^{\lfloor \log_2(n-1) \rfloor}}}$

f) $a_n = \boxed{\binom{3n-3}{n-1}}$

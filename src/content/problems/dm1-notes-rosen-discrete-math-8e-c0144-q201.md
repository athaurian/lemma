---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q201"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 75
question_label: "75"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 187)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

75. Prove or disprove each of these statements about the floor and ceiling functions.

a) $\lceil \lfloor x \rfloor \rceil = \lfloor x \rfloor$ for all real numbers $x$.

b) $\lfloor 2x \rfloor = 2\lfloor x \rfloor$ whenever $x$ is a real number.

c) $\lceil x \rceil + \lceil y \rceil - \lceil x + y \rceil = 0$ or 1 whenever $x$ and $y$ are real numbers.

d) $\lceil xy \rceil = \lceil x \rceil \lceil y \rceil$ for all real numbers $x$ and $y$.

e) $\lceil x/2 \rceil = \lfloor (x + 1)/2 \rfloor$ for all real numbers $x$.

## Hint

For a "prove" item use the defining inequalities of floor and ceiling. For a "disprove" item a single counterexample with explicit values is enough.

## Solution

a) True: $\lfloor x \rfloor$ is an integer, and $\lceil k \rceil = k$ for integers $k$.

b) False: $x = 1/2$ gives $\lfloor 1 \rfloor = 1$ but $2\lfloor 1/2 \rfloor = 0$.

c) True: $\lceil x \rceil + \lceil y \rceil \ge x + y$, so it is an integer $\ge \lceil x + y \rceil$, hence the difference is $\ge 0$. Also $\lceil x \rceil < x + 1$ and $\lceil y \rceil < y + 1$, so the sum is $< x + y + 2$, hence the difference is $< 2$, i.e. at most 1.

d) False: $x = y = 3/2$ gives $\lceil 9/4 \rceil = 3$ but $\lceil 3/2 \rceil \lceil 3/2 \rceil = 4$.

e) False: $x = 5/2$ gives $\lceil 5/4 \rceil = 2$ but $\lfloor 7/4 \rfloor = 1$.

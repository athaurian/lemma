---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q31"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 31
question_label: "2.4 #31"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0194-q31.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 202)"
has_diagram: false
---

## Problem

What is the value of each of these sums of terms of a geometric progression?

a) $\sum_{j=0}^{8} 3 \cdot 2^j$

b) $\sum_{j=1}^{8} 2^j$

c) $\sum_{j=2}^{8} (-3)^j$

d) $\sum_{j=0}^{8} 2 \cdot (-3)^j$

## Hint

Use Theorem 1: for $r \ne 1$, $\sum_{j=0}^{n} a r^j = a\frac{r^{n+1} - 1}{r - 1}$. For sums starting at $j = m > 0$, subtract the first $m$ terms.

## Solution

a) $3 \cdot \dfrac{2^9 - 1}{2 - 1} = 3 \cdot 511 = \boxed{1533}$.

b) $\dfrac{2^9 - 2}{2 - 1} = 512 - 2 = \boxed{510}$.

c) Starting at $j = 2$: $(-3)^2 \cdot \dfrac{(-3)^7 - 1}{(-3) - 1} = 9 \cdot \dfrac{-2188}{-4} = 9 \cdot 547 = \boxed{4923}$.

d) $2 \cdot \dfrac{(-3)^9 - 1}{-3 - 1} = 2 \cdot \dfrac{-19684}{-4} = 2 \cdot 4921 = \boxed{9842}$.

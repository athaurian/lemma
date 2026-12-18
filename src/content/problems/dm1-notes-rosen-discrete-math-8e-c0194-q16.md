---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q16"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 16
question_label: "2.4 #16"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0194-q16.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 201)"
has_diagram: false
references:
  - kind: example
    label: Example 10
    source: /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
    page: 191
    excerpt: 'EXAMPLE 10 Solve the recurrence relation and initial condition in Example 5. Solution: We can successively apply the recurrence relation in Example 5, starting with the initial condition a1 = 2, and working upward until we reach an to deduce a closed formula for the sequence. We see that a2 = 2 + 3 a3 = (2 + 3) + 3 = 2 + 3 ⋅ 2 a4 = (2 + 2 ⋅ 3) + 3 = 2 + 3 ⋅ 3 ⋮ an = an−1 + 3 = (2 + 3 ⋅ (n − 2)) + 3 = 2 + 3(n − 1).'

---

## Problem

Find the solution to each of these recurrence relations with the given initial conditions. Use an iterative approach such as that used in Example 10.

a) $a_n = -a_{n-1}$, $a_0 = 5$

b) $a_n = a_{n-1} + 3$, $a_0 = 1$

c) $a_n = a_{n-1} - n$, $a_0 = 4$

d) $a_n = 2a_{n-1} - 3$, $a_0 = -1$

e) $a_n = (n + 1)a_{n-1}$, $a_0 = 2$

f) $a_n = 2n a_{n-1}$, $a_0 = 3$

g) $a_n = -a_{n-1} + n - 1$, $a_0 = 7$

## Hint

Iterate the recurrence back to $a_0$, recognizing the emerging sums and products: $1 + 2 + \cdots + n$, geometric sums for base $2$, and $n!$ for products.

## Solution

a) $a_n = (-1)^n a_0 = \boxed{5(-1)^n}$.

b) $a_n = a_0 + 3n = \boxed{1 + 3n}$.

c) $a_n = 4 - \sum_{k=1}^{n} k = \boxed{4 - \dfrac{n(n+1)}{2}}$.

d) Iterating, $a_n = 2^n a_0 - 3(2^n - 1) = -2^n - 3 \cdot 2^n + 3 = 3 - 4 \cdot 2^n = \boxed{3 - 2^{n+2}}$.

e) $a_n = 2 \cdot (2 \cdot 3 \cdots (n+1)) = \boxed{2(n+1)!}$.

f) $a_n = \boxed{3 \cdot 2^n \cdot n!}$.

g) Iterating, $a_n = \boxed{\dfrac{29(-1)^n + 2n - 1}{4}}$ (from $a_n = C(-1)^n + \frac{n}{2} - \frac{1}{4}$ with $C = \frac{29}{4}$).

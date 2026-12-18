---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q17"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 17
question_label: "2.4 #17"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0194-q17.py"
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

Find the solution to each of these recurrence relations and initial conditions. Use an iterative approach such as that used in Example 10.

a) $a_n = 3a_{n-1}$, $a_0 = 2$

b) $a_n = a_{n-1} + 2$, $a_0 = 3$

c) $a_n = a_{n-1} + n$, $a_0 = 1$

d) $a_n = a_{n-1} + 2n + 3$, $a_0 = 4$

e) $a_n = 2a_{n-1} - 1$, $a_0 = 1$

f) $a_n = 3a_{n-1} + 1$, $a_0 = 1$

g) $a_n = n a_{n-1}$, $a_0 = 5$

h) $a_n = 2n a_{n-1}$, $a_0 = 1$

## Hint

Unroll each recurrence to $a_0$. For (e), check the fixed point $a_n = 1$. For (f), use $\sum_{j=0}^{n-1} 3^j = \frac{3^n - 1}{2}$.

## Solution

a) $a_n = \boxed{2 \cdot 3^n}$.

b) $a_n = \boxed{3 + 2n}$.

c) $a_n = \boxed{1 + \dfrac{n(n+1)}{2}}$.

d) $a_n = 4 + n(n+1) + 3n = n^2 + 4n + 4 = \boxed{(n+2)^2}$.

e) $a_n = \boxed{1}$ for all $n$, because $1$ is a fixed point: $2 \cdot 1 - 1 = 1$.

f) $a_n = 3^n a_0 + \sum_{j=0}^{n-1} 3^j = 3^n + \dfrac{3^n - 1}{2} = \boxed{\dfrac{3^{n+1} - 1}{2}}$.

g) $a_n = \boxed{5 \cdot n!}$.

h) $a_n = \boxed{2^n n!}$.

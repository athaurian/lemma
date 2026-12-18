---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q11"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 11
question_label: "2.4 #11"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0194-q11.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 200)"
has_diagram: false
---

## Problem

Let $a_n = 2^n + 5 \cdot 3^n$ for $n = 0, 1, 2, \dots$.

a) Find $a_0$, $a_1$, $a_2$, $a_3$, and $a_4$.

b) Show that $a_2 = 5a_1 - 6a_0$, $a_3 = 5a_2 - 6a_1$, and $a_4 = 5a_3 - 6a_2$.

c) Show that $a_n = 5a_{n-1} - 6a_{n-2}$ for all integers $n$ with $n \ge 2$.

## Hint

For (c), substitute $a_{n-1} = 2^{n-1} + 5 \cdot 3^{n-1}$ and $a_{n-2} = 2^{n-2} + 5 \cdot 3^{n-2}$, then collect the powers of 2 and of 3.

## Solution

a) $a_0 = 1 + 5 = \boxed{6}$, $a_1 = 2 + 15 = \boxed{17}$, $a_2 = 4 + 45 = \boxed{49}$, $a_3 = 8 + 135 = \boxed{143}$, $a_4 = 16 + 405 = \boxed{421}$.

b) $5a_1 - 6a_0 = 5 \cdot 17 - 6 \cdot 6 = 85 - 36 = 49 = a_2$.

$5a_2 - 6a_1 = 5 \cdot 49 - 6 \cdot 17 = 245 - 102 = 143 = a_3$.

$5a_3 - 6a_2 = 5 \cdot 143 - 6 \cdot 49 = 715 - 294 = 421 = a_4$.

c) For $n \ge 2$,

$$
5a_{n-1} - 6a_{n-2} = 5\left(2^{n-1} + 5 \cdot 3^{n-1}\right) - 6\left(2^{n-2} + 5 \cdot 3^{n-2}\right).
$$

Collecting the powers of $2$ and of $3$ separately,

$$
= \left(5 \cdot 2^{n-1} - 6 \cdot 2^{n-2}\right) + 5\left(5 \cdot 3^{n-1} - 6 \cdot 3^{n-2}\right)
= 2^{n-2}(10 - 6) + 5 \cdot 3^{n-2}(15 - 6)
= 4 \cdot 2^{n-2} + 45 \cdot 3^{n-2}.
$$

Since $4 \cdot 2^{n-2} = 2^n$ and $45 \cdot 3^{n-2} = 5 \cdot 9 \cdot 3^{n-2} = 5 \cdot 3^n$, this equals $2^n + 5 \cdot 3^n = a_n$.

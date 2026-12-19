---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q49"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 49
question_label: "Exercise 49"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q49.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 572 / book p. 551)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A coding system encodes messages using strings of octal (base 8) digits. A codeword is considered valid if and only if it contains an even number of 7s.

a) Find a linear nonhomogeneous recurrence relation for the number of valid codewords of length $n$. What are the initial conditions?

b) Solve this recurrence relation using Theorem 6 in Section 8.2.

c) Solve this recurrence relation using generating functions.

## Hint

Split the valid words of length $n$ by their last digit: a non-7 digit keeps the parity of 7s, a 7 flips it. There are $8^{n-1}$ words of length $n-1$ in total.

## Solution

a) Let $a_n$ be the number of valid codewords of length $n$. Appending one of the 7 non-7 digits to a valid word of length $n-1$ gives $7a_{n-1}$ valid words. Appending a 7 to a word with an odd number of 7s also gives a valid word, and there are $8^{n-1} - a_{n-1}$ words with an odd number of 7s. Hence
$$a_n = 7a_{n-1} + (8^{n-1} - a_{n-1}) = 6a_{n-1} + 8^{n-1}.$$
The initial condition is $a_0 = 1$ (the empty word), which gives $a_1 = 7$.

b) The homogeneous solution is $B\cdot 6^n$. Since $8$ is not a characteristic root, try a particular solution $A\cdot 8^n$:
$$A8^n = 6A8^{n-1} + 8^{n-1} \implies 8A = 6A + 1 \implies A = \frac12.$$
So $a_n = B6^n + \frac12 8^n$, and $a_0 = 1$ gives $B = \frac12$. Therefore
$$a_n = \frac{6^n + 8^n}{2}.$$

c) Let $A(x) = \sum_{n \ge 0} a_n x^n$. Multiplying $a_n - 6a_{n-1} = 8^{n-1}$ by $x^n$ and summing over $n \ge 1$:
$$A(x) - 1 - 6xA(x) = \frac{x}{1 - 8x}.$$
Hence
$$A(x)(1 - 6x) = 1 + \frac{x}{1 - 8x} = \frac{1 - 7x}{1 - 8x},\qquad A(x) = \frac{1 - 7x}{(1 - 6x)(1 - 8x)} = \frac{1/2}{1 - 6x} + \frac{1/2}{1 - 8x}.$$
Therefore $a_n = \frac12 6^n + \frac12 8^n = \dfrac{6^n + 8^n}{2}$.

---
id: dm1-notes-rosen-discrete-math-8e-c0194-q26
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)
paper_slug: dm1-notes-rosen-discrete-math-8e-c0194
question_number: 26
question_label: '2.4 #26'
points: null
language: en
topics:
- functions-and-sequences
difficulty: 2
question_format: open
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 201)
has_diagram: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0194-q25
---

## Problem

For each of these lists of integers, provide a simple formula or rule that generates the terms of an integer sequence that begins with the given list. Assuming that your formula or rule is correct, determine the next three terms of the sequence.

a) 3, 6, 11, 18, 27, 38, 51, 66, 83, 102, ...

b) 7, 11, 15, 19, 23, 27, 31, 35, 39, 43, ...

c) 1, 10, 11, 100, 101, 110, 111, 1000, 1001, 1010, 1011, ...

d) 1, 2, 2, 2, 3, 3, 3, 3, 3, 5, 5, 5, 5, 5, 5, 5, ...

e) 0, 2, 8, 26, 80, 242, 728, 2186, 6560, 19682, ...

f) 1, 3, 15, 105, 945, 10395, 135135, 2027025, 34459425, ...

g) 1, 0, 0, 1, 1, 1, 0, 0, 0, 0, 1, 1, 1, 1, 1, ...

h) 2, 4, 16, 256, 65536, 4294967296, ...

## Hint

Look for squares plus a constant, an arithmetic progression, binary representations, Fibonacci numbers with odd repetition counts, powers of 3, double factorials, alternating blocks, and repeated squaring.

## Solution

One natural rule for each list and the next three terms:

a) $n^2 + 2$ for $n = 1, 2, \dots$. Next: $\boxed{123, 146, 171}$.

b) Arithmetic with difference 4. Next: $\boxed{47, 51, 55}$.

c) The positive integers written in base 2: $1, 10, 11, 100, \dots$. Next: $\boxed{1100, 1101, 1110}$ (that is, 12, 13, 14).

d) Fibonacci numbers $1, 2, 3, 5, 8, \dots$, where each is repeated $1, 3, 5, 7, \dots$ times. Next: $\boxed{8, 8, 8}$.

e) $3^n - 1$ for $n = 0, 1, 2, \dots$. Next: $\boxed{59048, 177146, 531440}$.

f) Odd double factorials $(2n-1)!! = 1 \cdot 3 \cdots (2n-1)$. Next: $19!! = \boxed{654729075}$, $21!! = \boxed{13749310575}$, $23!! = \boxed{316234143225}$.

g) Blocks of 1s and 0s with lengths $1, 2, 3, 4, 5, \dots$, starting with 1s. Next: $\boxed{0, 0, 0}$.

h) Repeated squaring starting from 2: $a_{k+1} = a_k^2$, equivalently $2^{2^k}$. Next: $2^{64} = \boxed{18446744073709551616}$, then $\boxed{2^{128}}, \boxed{2^{256}}$.

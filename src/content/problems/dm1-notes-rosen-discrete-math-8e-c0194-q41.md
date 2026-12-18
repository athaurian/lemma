---
id: dm1-notes-rosen-discrete-math-8e-c0194-q41
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)
paper_slug: dm1-notes-rosen-discrete-math-8e-c0194
question_number: 41
question_label: '2.4 #41'
points: null
language: en
topics:
- functions-and-sequences
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0194-q41.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 202)
has_diagram: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0194-q42
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0194-q42
- dm1-notes-rosen-discrete-math-8e-c0194-q40
- dm1-notes-rosen-discrete-math-8e-c0194-q39
---

## Problem

Find $\sum_{k=10}^{20} k^2(k - 3)$. (Use Table 2.)

## Hint

Expand $k^2(k-3) = k^3 - 3k^2$ and sum each power separately over the range, subtracting the sums for $k \le 9$.

## Solution

Since $k^2(k-3) = k^3 - 3k^2$,

$$
\sum_{k=10}^{20} k^3 = 42075, \qquad \sum_{k=10}^{20} k^2 = 2585,
$$

where $42075 = 44100 - 2025 = \left(\frac{20 \cdot 21}{2}\right)^2 - \left(\frac{9 \cdot 10}{2}\right)^2$ and $2585 = 2870 - 285 = \frac{20 \cdot 21 \cdot 41}{6} - \frac{9 \cdot 10 \cdot 19}{6}$. Hence

$$
\sum_{k=10}^{20} k^2(k - 3) = 42075 - 3 \cdot 2585 = 42075 - 7755 = \boxed{34320}.
$$

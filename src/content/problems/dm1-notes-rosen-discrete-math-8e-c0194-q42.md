---
id: dm1-notes-rosen-discrete-math-8e-c0194-q42
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)
paper_slug: dm1-notes-rosen-discrete-math-8e-c0194
question_number: 42
question_label: '2.4 #42'
points: null
language: en
topics:
- functions-and-sequences
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0194-q42.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 202)
has_diagram: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0194-q41
- dm1-notes-rosen-discrete-math-8e-c0194-q40
- dm1-notes-rosen-discrete-math-8e-c0194-q39
---

## Problem

Find $\sum_{k=10}^{20} (k - 1)(2k^2 + 1)$. (Use Table 2.)

## Hint

Expand the summand as $2k^3 - 2k^2 + k - 1$ and sum each term over the range using Table 2.

## Solution

Expanding, $(k-1)(2k^2+1) = 2k^3 - 2k^2 + k - 1$. From the previous exercise, over $k = 10, \dots, 20$,

$$
\sum k^3 = 42075, \qquad \sum k^2 = 2585, \qquad \sum k = 210 - 45 = 165, \qquad \sum 1 = 11.
$$

Hence

$$
\sum_{k=10}^{20} (k-1)(2k^2+1) = 2 \cdot 42075 - 2 \cdot 2585 + 165 - 11 = 84150 - 5170 + 154 = \boxed{79134}.
$$

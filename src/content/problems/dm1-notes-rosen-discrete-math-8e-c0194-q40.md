---
id: dm1-notes-rosen-discrete-math-8e-c0194-q40
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)
paper_slug: dm1-notes-rosen-discrete-math-8e-c0194
question_number: 40
question_label: '2.4 #40'
points: null
language: en
topics:
- functions-and-sequences
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0194-q40.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 202)
has_diagram: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0194-q42
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0194-q42
- dm1-notes-rosen-discrete-math-8e-c0194-q41
- dm1-notes-rosen-discrete-math-8e-c0194-q39
---

## Problem

Find $\sum_{k=99}^{200} k^3$. (Use Table 2.)

## Hint

Use $\sum_{k=1}^{n} k^3 = \left(\frac{n(n+1)}{2}\right)^2$ and subtract the first 98 cubes.

## Solution

$$
\sum_{k=99}^{200} k^3 = \left(\frac{200 \cdot 201}{2}\right)^2 - \left(\frac{98 \cdot 99}{2}\right)^2 = 20100^2 - 4851^2 = 404010000 - 23532201 = \boxed{380477799}.
$$

---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q386
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 20
question_label: '20'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q386.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 192 / book p. 183)
has_diagram: false
---

## Problem

In Problems 1-27, make an analysis as suggested in the summary above and then sketch the graph.

$$H(q) = q^2|q|$$

## Hint

Note that $q^2|q| = |q|^3$: the function is even. Split at the origin and differentiate the pieces.

## Solution

Since $q^2 = |q|^2$, we have $H(q) = |q|^3$, so $H$ is even and the graph is symmetric about the vertical axis, with
$$H(q) = \begin{cases} q^3, & q \ge 0 \\ -q^3, & q < 0 \end{cases}$$
$H(0) = 0$ is the only intercept and $H(q) \ge 0$ everywhere.

$$H'(q) = 3q|q| = \begin{cases} 3q^2, & q > 0 \\ -3q^2, & q < 0 \end{cases}$$
(and $H'(0) = 0$), so $H' < 0$ for $q < 0$ and $H' > 0$ for $q > 0$: $H$ decreases on $(-\infty,0)$ and increases on $(0,\infty)$, with a local (and global) minimum at $(0,0)$.

$$H''(q) = 6|q| = \begin{cases} 6q, & q > 0 \\ -6q, & q < 0 \end{cases}$$
which is positive on both sides (and $0$ at the origin): the graph is concave up everywhere and there is no inflection point.

Sketch: a cup-shaped curve, symmetric about the vertical axis, extremely flat at the origin where it touches the axis, and growing like a cubic for large $|q|$.

$$\boxed{\text{minimum } (0,0), \text{ decreasing } q<0, \text{ increasing } q>0, \text{ concave up everywhere}}$$

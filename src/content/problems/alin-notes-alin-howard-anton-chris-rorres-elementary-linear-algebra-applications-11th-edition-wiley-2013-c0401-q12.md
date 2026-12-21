---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex65"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q12.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 407 / book p. 393)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-4, find the least squares quadratic fit $y = a_0 + a_1x + a_2x^2$ to the data points, and show that the result is reasonable by graphing the fitted curve and plotting the data in the same coordinate system.

4. $(1, -2), (0, -1), (1, 0), (2, 4)$

## Hint

Build $M$ from the powers of each $x_i$, then solve the normal system.

## Solution

Here
$$M = \begin{bmatrix} 1 & 1 & 1 \\ 1 & 0 & 0 \\ 1 & 1 & 1 \\ 1 & 2 & 4 \end{bmatrix}, \qquad \mathbf{y} = \begin{bmatrix} -2 \\ -1 \\ 0 \\ 4 \end{bmatrix}.$$
The normal system is
$$\begin{aligned} 4a_0 + 4a_1 + 6a_2 &= 1 \\ 4a_0 + 6a_1 + 10a_2 &= 6 \\ 6a_0 + 10a_1 + 18a_2 &= 14 \end{aligned}$$
with solution $a_0 = -1$, $a_1 = -5/2$, $a_2 = 5/2$. Thus
$$y = -1 - \frac{5}{2}x + \frac{5}{2}x^2.$$
The fitted parabola opens upward and passes near $(-1, -2)$, $(-1, 0)$ and $(4, 4)$ at $x = 0, 1, 2$, which matches the concave-up pattern of the data.

---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex65"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q10.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 407 / book p. 393)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-2, find the least squares straight line fit $y = ax + b$ to the data points, and show that the result is reasonable by graphing the fitted line and plotting the data in the same coordinate system.

2. $(0, 1), (2, 0), (3, 1), (3, 2)$

## Hint

Set up the normal equations with the design matrix $M$ whose rows are $(1, x_i)$.

## Solution

With $M = \begin{bmatrix} 1 & 0 \\ 1 & 2 \\ 1 & 3 \\ 1 & 3 \end{bmatrix}$ and $\mathbf{y} = \begin{bmatrix} 1 \\ 0 \\ 1 \\ 2 \end{bmatrix}$,
$$M^TM = \begin{bmatrix} 4 & 8 \\ 8 & 22 \end{bmatrix}, \qquad M^T\mathbf{y} = \begin{bmatrix} 4 \\ 9 \end{bmatrix}.$$
The normal equations $4b + 8a = 4$ and $8b + 22a = 9$ give $b = 2/3$ and $a = 1/6$, so
$$y = \frac{1}{6}x + \frac{2}{3}.$$
The points scatter about a gently rising line, which the fit reflects, with residuals $1/3$, $-1$, $1/6$ and $5/6$.

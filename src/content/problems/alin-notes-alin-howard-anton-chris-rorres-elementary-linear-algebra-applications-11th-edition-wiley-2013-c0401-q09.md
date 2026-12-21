---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex65"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q09.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 407 / book p. 393)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-2, find the least squares straight line fit $y = ax + b$ to the data points, and show that the result is reasonable by graphing the fitted line and plotting the data in the same coordinate system.

1. $(0, 0), (1, 2), (2, 7)$

## Hint

Form the normal equations $M^TM\mathbf{v} = M^T\mathbf{y}$ with $M$ the matrix whose rows are $(1, x_i)$ and $\mathbf{v} = (b, a)^T$.

## Solution

With $M = \begin{bmatrix} 1 & 0 \\ 1 & 1 \\ 1 & 2 \end{bmatrix}$ and $\mathbf{y} = \begin{bmatrix} 0 \\ 2 \\ 7 \end{bmatrix}$,
$$M^TM = \begin{bmatrix} 3 & 3 \\ 3 & 5 \end{bmatrix}, \qquad M^T\mathbf{y} = \begin{bmatrix} 9 \\ 16 \end{bmatrix}.$$
The normal equations are $3b + 3a = 9$ and $3b + 5a = 16$ (using $\mathbf{v} = (b,a)^T$). Subtracting gives $2a = 7$, so $a = 7/2$ and $b = -1/2$. The least squares line is
$$y = \frac{7}{2}x - \frac{1}{2}.$$
The data rise steeply as $x$ increases, and the fitted line follows that upward trend closely, with residuals $-1/2$, $0$ and $-1/2$.

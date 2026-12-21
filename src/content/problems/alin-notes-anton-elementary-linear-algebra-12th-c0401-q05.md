---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.5 (Mathematical Modeling Using Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 5
question_label: "6.5 Exercise 5"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q05.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 405 / book p. 391)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

5. Find a curve of the form $y = a + (b/x)$ that best fits the data points $(1, 7)$, $(3, 3)$, $(6, 1)$ by making the substitution $X = 1/x$.

## Hint

After the substitution $X = 1/x$ the model becomes the straight line $y = a + bX$, so fit a least squares line to the transformed data $(X, y)$.

## Solution

With $X = 1/x$ the data become $(1, 7)$, $\left(\frac{1}{3}, 3\right)$, $\left(\frac{1}{6}, 1\right)$ and the model is $y = a + bX$. The design matrix has columns $1$ and $X$, so
$$M^TM = \begin{bmatrix} 3 & \frac{3}{2} \\ \frac{3}{2} & \frac{41}{36} \end{bmatrix}, \qquad M^T\mathbf{y} = \begin{bmatrix} 11 \\ \frac{49}{6} \end{bmatrix}.$$
Since $\det(M^TM) = \frac{7}{6}$,
$$\begin{bmatrix} a \\ b \end{bmatrix} = \frac{6}{7}\begin{bmatrix} \frac{41}{36} & -\frac{3}{2} \\ -\frac{3}{2} & 3 \end{bmatrix}\begin{bmatrix} 11 \\ \frac{49}{6} \end{bmatrix} = \begin{bmatrix} \frac{5}{21} \\ \frac{48}{7} \end{bmatrix}.$$
Hence the best-fitting curve is
$$y = \frac{5}{21} + \frac{48}{7x}.$$
It gives $y \approx 7.10$, $2.52$, $1.38$ at $x = 1, 3, 6$, close to the data, and the residuals $\frac{2}{21}$, $-\frac{10}{21}$, $\frac{8}{21}$ sum to zero.

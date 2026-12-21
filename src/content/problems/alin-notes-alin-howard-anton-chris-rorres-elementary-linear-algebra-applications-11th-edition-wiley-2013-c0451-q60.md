---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q60"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 7 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-supp7"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q60.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 459 / book p. 445)"
rubric_files: []
has_diagram: false
---

## Problem

8. Find an orthogonal change of variable that eliminates the cross product terms in each quadratic form, and express the quadratic form in terms of the new variables.
(a) $-3x_1^2 + 5x_2^2 + 2x_1x_2$
(b) $-5x_1^2 + x_2^2 - x_3^2 + 6x_1x_3 + 4x_1x_2$

## Hint

For a symmetric matrix $A$, write the form as $\mathbf{x}^T A\mathbf{x}$ and set $\mathbf{x} = P\mathbf{y}$ with $P$ an orthogonal matrix of unit eigenvectors. Then the form becomes $\lambda_1 y_1^2 + \lambda_2 y_2^2 + \lambda_3 y_3^2$.

## Solution

(a) Here
$$A = \begin{bmatrix} -3 & 1 \\ 1 & 5 \end{bmatrix}, \qquad \det(\lambda I - A) = \lambda^2 - 2\lambda - 16,$$
so the eigenvalues are $\lambda_1 = 1 + \sqrt{17}$ and $\lambda_2 = 1 - \sqrt{17}$, with orthonormal eigenvectors
$$\mathbf{p}_1 = \frac{1}{\sqrt{34 - 8\sqrt{17}}}\begin{bmatrix} \sqrt{17} - 4 \\ 1 \end{bmatrix}, \qquad \mathbf{p}_2 = \frac{1}{\sqrt{34 + 8\sqrt{17}}}\begin{bmatrix} -\sqrt{17} - 4 \\ 1 \end{bmatrix}.$$
With $\mathbf{x} = P\mathbf{y}$, $P = [\mathbf{p}_1\ |\ \mathbf{p}_2]$, the change of variable is orthogonal and
$$-3x_1^2 + 5x_2^2 + 2x_1x_2 = (1+\sqrt{17})y_1^2 + (1-\sqrt{17})y_2^2.$$

(b) Here
$$A = \begin{bmatrix} -5 & 2 & 3 \\ 2 & 1 & 0 \\ 3 & 0 & -1 \end{bmatrix}, \qquad \det(\lambda I - A) = \lambda^3 + 5\lambda^2 - 14\lambda = \lambda(\lambda - 2)(\lambda + 7),$$
so the eigenvalues are $2$, $-7$, $0$. Orthonormal eigenvectors are
$$\lambda = -7:\ \frac{1}{\sqrt{21}}\begin{bmatrix} -4 \\ 1 \\ 2 \end{bmatrix}, \qquad \lambda = 0:\ \frac{1}{\sqrt{14}}\begin{bmatrix} 1 \\ -2 \\ 3 \end{bmatrix}, \qquad \lambda = 2:\ \frac{1}{\sqrt{6}}\begin{bmatrix} 1 \\ 2 \\ 1 \end{bmatrix}.$$
With $P$ the orthogonal matrix having these vectors as columns and $\mathbf{x} = P\mathbf{y}$,
$$-5x_1^2 + x_2^2 - x_3^2 + 6x_1x_3 + 4x_1x_2 = -7y_1^2 + 0\cdot y_2^2 + 2y_3^2 = -7y_1^2 + 2y_3^2.$$

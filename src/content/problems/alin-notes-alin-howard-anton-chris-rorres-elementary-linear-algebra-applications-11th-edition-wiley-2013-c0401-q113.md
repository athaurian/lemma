---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q113"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex72"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "linear-transformations"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q113.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 430 / book p. 416)"
rubric_files: []
has_diagram: false
---

## Problem

23. Let $T_A : R^2 \to R^2$ be multiplication by $A$. Find two orthogonal unit vectors $\mathbf{u}_1$ and $\mathbf{u}_2$ such that $T_A(\mathbf{u}_1)$ and $T_A(\mathbf{u}_2)$ are orthogonal.
(a) $A = \begin{bmatrix} -1 & 1 \\ 1 & 1 \end{bmatrix}$
(b) $A = \begin{bmatrix} 1 & 2 \\ 2 & 1 \end{bmatrix}$

## Hint

For a symmetric matrix, orthonormal eigenvectors work: $T_A(\mathbf{u}_i) = \lambda_i\mathbf{u}_i$ and eigenvectors for distinct eigenvalues are orthogonal.

## Solution

(a) The eigenvalues of $\begin{bmatrix} -1 & 1 \\ 1 & 1 \end{bmatrix}$ are $\sqrt{2}$ and $-\sqrt{2}$. Orthonormal eigenvectors are
$$\mathbf{u}_1 = \frac{1}{\sqrt{4+2\sqrt{2}}}\begin{bmatrix} 1 \\ 1+\sqrt{2} \end{bmatrix}, \qquad \mathbf{u}_2 = \frac{1}{\sqrt{4-2\sqrt{2}}}\begin{bmatrix} 1 \\ 1-\sqrt{2} \end{bmatrix}.$$
Then $T_A(\mathbf{u}_1) = \sqrt{2}\,\mathbf{u}_1$ and $T_A(\mathbf{u}_2) = -\sqrt{2}\,\mathbf{u}_2$ are orthogonal.

(b) The eigenvalues are $3$ and $-1$, with orthonormal eigenvectors $\mathbf{u}_1 = \frac{1}{\sqrt{2}}(1,1)$ and $\mathbf{u}_2 = \frac{1}{\sqrt{2}}(1,-1)$. Then $T_A(\mathbf{u}_1) = 3\mathbf{u}_1$ and $T_A(\mathbf{u}_2) = -\mathbf{u}_2$ are orthogonal.

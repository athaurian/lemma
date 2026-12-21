---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q114"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex72"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "linear-transformations"
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q114.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 430 / book p. 416)"
rubric_files: []
has_diagram: false
---

## Problem

24. Let $T_A : R^3 \to R^3$ be multiplication by $A$. Find two orthogonal unit vectors $\mathbf{u}_1$ and $\mathbf{u}_2$ such that $T_A(\mathbf{u}_1)$ and $T_A(\mathbf{u}_2)$ are orthogonal.
(a) $A = \begin{bmatrix} 4 & 2 & 2 \\ 2 & 4 & 2 \\ 2 & 2 & 4 \end{bmatrix}$
(b) $A = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 1 \\ 0 & 1 & 1 \end{bmatrix}$

## Hint

Both matrices are symmetric, so orthonormal eigenvectors give $T_A(\mathbf{u}_i) = \lambda_i\mathbf{u}_i$. Pick eigenvectors with distinct eigenvalues.

## Solution

(a) The eigenvalues are $8$ and $2$ (twice). Take $\mathbf{u}_1 = \frac{1}{\sqrt{2}}(1,-1,0)$ from the eigenspace for $\lambda = 2$ and $\mathbf{u}_2 = \frac{1}{\sqrt{3}}(1,1,1)$ for $\lambda = 8$. Then $T_A(\mathbf{u}_1) = 2\mathbf{u}_1$ and $T_A(\mathbf{u}_2) = 8\mathbf{u}_2$ are orthogonal.

(b) The eigenvalues are $1$ (for the $x$-axis), $2$ (for $(0,1,1)$) and $0$ (for $(0,1,-1)$). Take $\mathbf{u}_1 = (1,0,0)$ and $\mathbf{u}_2 = \frac{1}{\sqrt{2}}(0,1,1)$. Then $T_A(\mathbf{u}_1) = \mathbf{u}_1$ and $T_A(\mathbf{u}_2) = 2\mathbf{u}_2$ are orthogonal.

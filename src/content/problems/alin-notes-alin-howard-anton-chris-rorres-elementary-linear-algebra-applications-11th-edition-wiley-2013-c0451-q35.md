---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q35"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 32
question_label: "32"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q35.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 458 / book p. 444)"
rubric_files: []
has_diagram: false
---

## Problem

32. Let $T_A: \mathbb{C}^2 \to \mathbb{C}^2$ be multiplication by the Hermitian matrix $A$ in Exercise 14, and find two orthogonal unit vectors $\mathbf{u}_1$ and $\mathbf{u}_2$ for which $T_A(\mathbf{u}_1)$ and $T_A(\mathbf{u}_2)$ are orthogonal.

## Hint

Eigenvectors of a Hermitian matrix belonging to different eigenvalues are orthogonal, and $T_A$ merely rescales each eigenvector by its eigenvalue.

## Solution

For $A = \begin{bmatrix} 3 & -i \\ i & 3 \end{bmatrix}$ the characteristic polynomial is $(3-\lambda)^2 - 1$, so the eigenvalues are $2$ and $4$, with eigenvectors $(i,\ 1)$ and $(-i,\ 1)$ respectively.

Normalizing,
$$\mathbf{u}_1 = \frac{1}{\sqrt2}\begin{bmatrix} i \\ 1 \end{bmatrix}, \qquad \mathbf{u}_2 = \frac{1}{\sqrt2}\begin{bmatrix} -i \\ 1 \end{bmatrix}.$$
Both are unit vectors and
$$\mathbf{u}_1 \cdot \mathbf{u}_2 = \frac{1}{2}\left(i\overline{(-i)} + 1\right) = \frac{1}{2}(-1+1) = 0,$$
so they are orthogonal. Since $T_A(\mathbf{u}_1) = 2\mathbf{u}_1$ and $T_A(\mathbf{u}_2) = 4\mathbf{u}_2$,
$$T_A(\mathbf{u}_1) \cdot T_A(\mathbf{u}_2) = 8(\mathbf{u}_1 \cdot \mathbf{u}_2) = 0,$$
so the images are orthogonal as well.

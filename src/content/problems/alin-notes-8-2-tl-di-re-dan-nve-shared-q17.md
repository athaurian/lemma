---
id: "alin-notes-8-2-tl-di-re-dan-nve-shared-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 8.2 Transformasi Linear di Ruang Euclid dan Nilai Eigen"
paper_slug: "alin-notes-8-2-tl-di-re-dan-nve-shared"
question_number: 17
question_label: "Contoh 17"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-8-2-tl-di-re-dan-nve-shared-q17.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8.2 TL di RE dan NVE shared.pdf (p. 49)"
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8.2 TL di RE dan NVE shared.pdf (p. 50)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Combines the task list on page 49 with parts a-c on page 50, which continue the same example."
  - "The printed point '(9, ))' is malformed in the source. It is kept verbatim and is not evaluated in the solution."
---

## Problem

Pencerminan terhadap sumbu garis $y=x$

• Tentukan matriks standar dari $T$

• Tentukan peta dari $(2, 3)$, $(9, ))$ $(0, 9)$

• Nilai dan vektor eigen $T$

• Range dan Kernel $T$

• Rank dan nulitas $T$

a. Tentukan vektor eigen untuk nilai eigen -1.

b. Vektor apa yang dipetakan ke vektor nol?

c. Hitung $\det(T)$.

## Hint

Reflection across $y = x$ swaps the coordinates. Write $T(x, y) = (y, x)$ and read off the matrix. Then solve $T(v) = \lambda v$.

## Solution

The reflection swaps the coordinates:

$$T\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} y \\ x \end{pmatrix} = \begin{pmatrix} 0 \cdot x + 1 \cdot y \\ 1 \cdot x + 0 \cdot y \end{pmatrix} = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix},$$

so $[T] = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$.

Images: $(2, 3) \mapsto (3, 2)$ and $(0, 9) \mapsto (9, 0)$. The point printed as $(9, ))$ is missing a coordinate, so its image cannot be determined.

Nilai dan vektor eigen: $\det([T] - \lambda I) = \begin{vmatrix} -\lambda & 1 \\ 1 & -\lambda \end{vmatrix} = \lambda^2 - 1$, so $\lambda = 1$ or $\lambda = -1$.

- For $\lambda = 1$: $(y, x) = (x, y)$ gives $x = y$, so the eigenvectors are $(a, a)$ with $a \neq 0$.
- For $\lambda = -1$: $(y, x) = (-x, -y)$ gives $y = -x$, so the eigenvectors are $(a, -a)$ with $a \neq 0$.

a. $(a, -a)$ with $a \neq 0$.

b. $T(x, y) = (0, 0)$ means $y = 0$ and $x = 0$. Only the zero vector is mapped to the zero vector.

c. $\det(T) = 0 \cdot 0 - 1 \cdot 1 = -1$.

Range dan kernel: the columns $(1, 0)$ and $(0, 1)$ span $\mathbb{R}^2$, so $\operatorname{Range}(T) = \mathbb{R}^2$, while $\operatorname{Kernel}(T) = \{(0, 0)\}$. Hence rank $T = 2$ and nulitas $T = 0$. This matches $\lambda_1\lambda_2 = \det(T) = -1$.

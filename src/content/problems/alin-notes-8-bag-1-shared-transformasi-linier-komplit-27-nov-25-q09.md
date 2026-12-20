---
id: "alin-notes-8-bag-1-shared-transformasi-linier-komplit-27-nov-25-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Transformasi Linier"
paper_slug: "alin-notes-8-bag-1-shared-transformasi-linier-komplit-27-nov-25"
question_number: 9
question_label: "Latihan: proyeksi pada sumbu-y"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-8-bag-1-shared-transformasi-linier-komplit-27-nov-25-q09.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8 bag 1 shared Transformasi Linier komplit 27 Nov 25.pdf (p. 32)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Item 5 in the problem statement is handwritten on the slide."
---
## Problem

Latihan: proyeksi pada sumbu-y

1. Tentukan hasil proyeksi vektor $(x, y)$ pada sumbu-y.
2. Tulislah setiap komponen vektor yang dihasilkan sebagai kombinasi linier $x$ dan $y$.
3. Tentukan matriks standar operator linier proyeksi pada sumbu-y.
4. Tentukan semua nilai eigen dan vektor eigen dari matriks tersebut.
5. Tentukan masing-masing ruang eigennya.

## Hint

Projecting onto the y-axis keeps the y-coordinate and sets the x-coordinate to zero. The columns of the standard matrix are the images of the standard basis vectors, and the eigenvalues come from $\det([T] - \lambda I) = 0$.

## Solution

**1.** The projection of $(x, y)$ onto the y-axis is the point of that axis closest to it, namely $(0, y)$.

**2.** Writing each component as a linear combination of $x$ and $y$:

$$T\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 0 \\ y \end{bmatrix} = \begin{bmatrix} 0 \cdot x + 0 \cdot y \\ 0 \cdot x + 1 \cdot y \end{bmatrix}.$$

**3.** The columns of the standard matrix are $T(e_1) = (0, 0)$ and $T(e_2) = (0, 1)$, so

$$[T] = \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}.$$

**4.** The characteristic polynomial is

$$\det([T] - \lambda I) = \det\begin{bmatrix} -\lambda & 0 \\ 0 & 1 - \lambda \end{bmatrix} = -\lambda(1 - \lambda) = \lambda(\lambda - 1),$$

so the eigenvalues are $\lambda = 0$ and $\lambda = 1$.

For $\lambda = 1$, solve $([T] - I)v = 0$:

$$\begin{bmatrix} -1 & 0 \\ 0 & 0 \end{bmatrix}\begin{bmatrix} v_1 \\ v_2 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix} \implies v_1 = 0,$$

with $v_2$ free. The eigenvectors are $(0, t)$ with $t \neq 0$.

For $\lambda = 0$, solve $[T]v = 0$:

$$\begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} v_1 \\ v_2 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix} \implies v_2 = 0,$$

with $v_1$ free. The eigenvectors are $(t, 0)$ with $t \neq 0$.

**5.** The eigenspaces are

$$E_1 = \operatorname{span}\{(0, 1)\}, \qquad E_0 = \operatorname{span}\{(1, 0)\}.$$

Geometrically $E_1$ is the y-axis, the vectors fixed by the projection, and $E_0$ is the x-axis, the vectors sent to zero.

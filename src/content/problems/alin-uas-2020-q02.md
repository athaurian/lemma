---
id: "alin-uas-2020-q02"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "UAS Aljabar Linear (2020/2021)"
paper_slug: "alin-uas-2020"
question_number: 2
question_label: "2"
points: 10
language: "id"
topics:
  - "linear-transformations"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-uas-2020-q02.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Esai_UAS_Alin_Gsl_2020-2021.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "No official rubric exists for this exam. The answer was checked with SymPy in the verification script."
  - "Handwritten answer scripts in both source PDFs also solve this problem, but they are student work, not an official rubric."
---

## Problem

Diketahui transformasi $T: \mathbb{R}^2 \to \mathbb{R}^2$ dengan rumus $T(x,y) = (-x + 6y,\ 5y)$. Carilah:

a. Matriks standar transformasi $[T]$

b. Nilai Eigen dan vektor Eigen $[T]$

c. Rank dan nulitas $T$

d. $T^{-1}$ (jika ada)

## Hint

Compute $T(\mathbf{e}_1)$ and $T(\mathbf{e}_2)$ for the standard matrix, then use $\det(A - \lambda I) = 0$ for the eigenvalues and $(A - \lambda I)\mathbf{x} = \mathbf{0}$ for the eigenvectors. The determinant also settles the rank, the nullity, and whether the inverse exists.

## Solution

**(a)** With $\mathbf{e}_1 = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$ and $\mathbf{e}_2 = \begin{bmatrix} 0 \\ 1 \end{bmatrix}$,

$$T(\mathbf{e}_1) = \begin{bmatrix} -1 \\ 0 \end{bmatrix}, \qquad T(\mathbf{e}_2) = \begin{bmatrix} 6 \\ 5 \end{bmatrix},$$

so the standard matrix is

$$[T] = A = \begin{bmatrix} -1 & 6 \\ 0 & 5 \end{bmatrix}.$$

**(b)** The characteristic equation is

$$\det(A - \lambda I) = \det\begin{bmatrix} -1 - \lambda & 6 \\ 0 & 5 - \lambda \end{bmatrix} = (-1 - \lambda)(5 - \lambda) = 0,$$

so the eigenvalues are $\lambda = -1$ and $\lambda = 5$.

For $\lambda = -1$: $A + I = \begin{bmatrix} 0 & 6 \\ 0 & 6 \end{bmatrix}$, which gives $6y = 0$, so $y = 0$ and $x$ is free. An eigenvector is $\begin{bmatrix} 1 \\ 0 \end{bmatrix}$.

For $\lambda = 5$: $A - 5I = \begin{bmatrix} -6 & 6 \\ 0 & 0 \end{bmatrix}$, which gives $-6x + 6y = 0$, so $x = y$. An eigenvector is $\begin{bmatrix} 1 \\ 1 \end{bmatrix}$.

**(c)** Since $\det A = (-1)(5) - (6)(0) = -5 \neq 0$, the columns are linearly independent, so $\operatorname{rank}(T) = 2$ and $\operatorname{nullity}(T) = 2 - 2 = 0$.

**(d)** Because $\det A = -5 \neq 0$, $T^{-1}$ exists. For a $2 \times 2$ matrix,

$$A^{-1} = \frac{1}{\det A}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix} = \frac{1}{-5}\begin{bmatrix} 5 & -6 \\ 0 & -1 \end{bmatrix} = \begin{bmatrix} -1 & 6/5 \\ 0 & 1/5 \end{bmatrix}.$$

Therefore

$$T^{-1}(x,y) = \left(-x + \frac{6}{5}y,\ \frac{1}{5}y\right).$$

Check: $T\left(T^{-1}(x,y)\right) = \left(-\left(-x + \frac{6}{5}y\right) + 6\left(\frac{1}{5}y\right),\ 5\left(\frac{1}{5}y\right)\right) = (x, y)$.

---
id: "alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 7.1 Nilai dan Vektor Eigen"
paper_slug: "alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar"
question_number: 4
question_label: "Menentukan semua nilai eigen"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar-q04.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 7_1 Nilai dan Vektor Eigen Konsep Dasar.pdf (p. 22)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide prints the title as 'Menetukan semua nilai eigen' and leaves the determinant and characteristic equation unfinished."
---

## Problem

Menentukan semua nilai eigen dari $A$

$$A = \begin{bmatrix} 2 & 3 & 0 \\ 0 & -2 & 1 \\ 1 & 6 & 5 \end{bmatrix}$$

Mencari semua $\lambda$ sedemikian hingga $\det(A - \lambda I) = 0$

$$\det(A - \lambda I) = \ldots$$

Persamaan Karakteristik: $\ldots$

## Hint

Subtract $\lambda$ from the diagonal entries of $A$, expand the determinant, and solve the cubic that appears.

## Solution

First form $A - \lambda I$:

$$A - \lambda I = \begin{bmatrix} 2 - \lambda & 3 & 0 \\ 0 & -2 - \lambda & 1 \\ 1 & 6 & 5 - \lambda \end{bmatrix}.$$

Expand along the first column:

$$\det(A - \lambda I) = (2 - \lambda)\begin{vmatrix} -2 - \lambda & 1 \\ 6 & 5 - \lambda \end{vmatrix} + 1 \cdot \begin{vmatrix} 3 & 0 \\ -2 - \lambda & 1 \end{vmatrix}.$$

The two minors are

$$\begin{vmatrix} -2 - \lambda & 1 \\ 6 & 5 - \lambda \end{vmatrix} = (-2 - \lambda)(5 - \lambda) - 6 = \lambda^2 - 3\lambda - 16, \qquad \begin{vmatrix} 3 & 0 \\ -2 - \lambda & 1 \end{vmatrix} = 3.$$

So

$$\det(A - \lambda I) = (2 - \lambda)(\lambda^2 - 3\lambda - 16) + 3 = -\lambda^3 + 5\lambda^2 + 10\lambda - 29.$$

The characteristic equation is

$$\lambda^3 - 5\lambda^2 - 10\lambda + 29 = 0.$$

Substituting $\lambda = y + \frac{5}{3}$ removes the quadratic term:

$$y^3 - \frac{55}{3}y + \frac{83}{27} = 0.$$

Its Cardano discriminant $(q/2)^2 + (p/3)^3 = -\frac{658611}{2916}$ is negative, so the cubic has three distinct real roots. Since $p = -\frac{55}{3}$ and $q = \frac{83}{27}$, the trigonometric form of the roots is

$$\lambda_k = \frac{5}{3} + \frac{2\sqrt{55}}{3}\cos\left(\frac{1}{3}\arccos\left(-\frac{83}{110\sqrt{55}}\right) - \frac{2\pi k}{3}\right), \quad k = 0, 1, 2.$$

Numerically the eigenvalues are approximately $\lambda_1 \approx -2.6966$, $\lambda_2 \approx 1.8346$ and $\lambda_3 \approx 5.8620$.

As a check, the sum of the eigenvalues equals the trace of $A$, namely $5$, and their product equals $\det(A) = -29$.

---
id: "alin-ik22-lk-05-q12"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Ruang Hasil Kali Dalam & Penyelesaian Kuadrat Terkecil (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-05"
question_number: 12
question_label: "12"
language: "id"
topics:
  - "inner-product-spaces"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-ik22-lk-05-q12.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK5_RHKD-Mei 2023 rev KMJ_LS.pdf (p. 7)"
rubric_files: []
has_diagram: false
---

## Problem

Berikan contoh SPL dengan tiga sistem persamaan linear $Ax = b$ yang tidak konsisten. Tentukan persamaan normal dan selesaikan dengan LSS.

## Hint

Pick a $3 \times 2$ matrix $A$ and a vector $b$ that is not in the column space of $A$, for example the three equations of a line fit that miss one point. Then solve $A^T A x = A^T b$.

## Solution

Take
$$A = \begin{bmatrix} 1 & 1 \\ 1 & 2 \\ 1 & 3 \end{bmatrix}, \qquad b = \begin{bmatrix} 1 \\ 2 \\ 2 \end{bmatrix}.$$
The system is inconsistent. The first two equations give $x_1 = 0$ and $x_2 = 1$, but then $x_1 + 3x_2 = 3 \neq 2$, so no vector satisfies all three equations.

The normal equations are $A^T A x = A^T b$. Here
$$A^T A = \begin{bmatrix} 3 & 6 \\ 6 & 14 \end{bmatrix}, \qquad A^T b = \begin{bmatrix} 5 \\ 11 \end{bmatrix},$$
so
$$\begin{bmatrix} 3 & 6 \\ 6 & 14 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} 5 \\ 11 \end{bmatrix}.$$
Since $\det(A^T A) = 3 \cdot 14 - 6 \cdot 6 = 6 \neq 0$, the least squares solution is
$$x = (A^T A)^{-1} A^T b = \frac{1}{6}\begin{bmatrix} 14 & -6 \\ -6 & 3 \end{bmatrix}\begin{bmatrix} 5 \\ 11 \end{bmatrix} = \begin{bmatrix} \frac{2}{3} \\ \frac{1}{2} \end{bmatrix}.$$
The residual is
$$b - Ax = \begin{bmatrix} -\frac{1}{6} \\ \frac{1}{3} \\ -\frac{1}{6} \end{bmatrix},$$
whose entries sum to $0$ and satisfy $1 \cdot \left(-\frac{1}{6}\right) + 2 \cdot \frac{1}{3} + 3 \cdot \left(-\frac{1}{6}\right) = 0$, so it is orthogonal to both columns of $A$, as the normal equations require. The squared residual norm is $\frac{1}{6}$.
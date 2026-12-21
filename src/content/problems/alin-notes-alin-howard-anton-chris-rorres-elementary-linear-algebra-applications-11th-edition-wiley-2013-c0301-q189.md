---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q189"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.4, Exercise Set 5.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es54"
question_number: 18
question_label: "T1"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q189.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 346 / book p. 332)"
rubric_files: []
has_diagram: false
---

## Problem

T1. (a) Find the general solution of the following system by computing appropriate eigenvalues and eigenvectors.
$$\begin{aligned} y_1' &= 3y_1 + 2y_2 + 2y_3 \\ y_2' &= y_1 + 4y_2 + y_3 \\ y_3' &= -2y_1 - 4y_2 - y_3 \end{aligned}$$
(b) Find the solution that satisfies the initial conditions $y_1(0) = 0$, $y_2(0) = 1$, $y_3(0) = -3$. [Technology not required.]

## Hint

Compute the characteristic polynomial of the $3 \times 3$ coefficient matrix, find one eigenvector per eigenvalue, and then fit the three constants to the initial vector.

## Solution

The coefficient matrix is
$$A = \begin{bmatrix} 3 & 2 & 2 \\ 1 & 4 & 1 \\ -2 & -4 & -1 \end{bmatrix}.$$
Expanding the determinant,
$$\det(\lambda I - A) = \begin{vmatrix} \lambda - 3 & -2 & -2 \\ -1 & \lambda - 4 & -1 \\ 2 & 4 & \lambda + 1 \end{vmatrix} = \lambda^3 - 6\lambda^2 + 11\lambda - 6 = (\lambda - 1)(\lambda - 2)(\lambda - 3),$$
so the eigenvalues are $\lambda_1 = 1$, $\lambda_2 = 2$, $\lambda_3 = 3$.

Eigenvectors:
- For $\lambda_1 = 1$: $(I - A) = \begin{bmatrix} -2 & -2 & -2 \\ -1 & -3 & -1 \\ 2 & 4 & 2 \end{bmatrix}$ gives $p_1 + p_2 + p_3 = 0$ and $p_1 + 3p_2 + p_3 = 0$, hence $p_2 = 0$ and $p_3 = -p_1$, so $\mathbf{p}_1 = (1, 0, -1)^T$.
- For $\lambda_2 = 2$: $(2I - A) = \begin{bmatrix} -1 & -2 & -2 \\ -1 & -2 & -1 \\ 2 & 4 & 3 \end{bmatrix}$ gives $p_3 = 0$ and $p_1 = -2p_2$, so $\mathbf{p}_2 = (-2, 1, 0)^T$.
- For $\lambda_3 = 3$: $(3I - A) = \begin{bmatrix} 0 & -2 & -2 \\ -1 & -1 & -1 \\ 2 & 4 & 4 \end{bmatrix}$ gives $p_3 = -p_2$ and $p_1 = 0$, so $\mathbf{p}_3 = (0, 1, -1)^T$.

Hence the general solution is
$$\mathbf{y} = c_1 e^{x}\begin{bmatrix} 1 \\ 0 \\ -1 \end{bmatrix} + c_2 e^{2x}\begin{bmatrix} -2 \\ 1 \\ 0 \end{bmatrix} + c_3 e^{3x}\begin{bmatrix} 0 \\ 1 \\ -1 \end{bmatrix},$$
that is,
$$y_1 = c_1 e^{x} - 2c_2 e^{2x}, \qquad y_2 = c_2 e^{2x} + c_3 e^{3x}, \qquad y_3 = -c_1 e^{x} - c_3 e^{3x}.$$

(b) Set $x = 0$:
$$y_1(0) = c_1 - 2c_2 = 0, \qquad y_2(0) = c_2 + c_3 = 1, \qquad y_3(0) = -c_1 - c_3 = -3.$$
From the first equation $c_1 = 2c_2$ and from the second $c_3 = 1 - c_2$. Substituting in the third, $-2c_2 - (1 - c_2) = -3$, so $c_2 = 2$. Then $c_1 = 4$ and $c_3 = -1$. The solution is
$$y_1 = 4e^{x} - 4e^{2x}, \qquad y_2 = 2e^{2x} - e^{3x}, \qquad y_3 = -4e^{x} + e^{3x}.$$
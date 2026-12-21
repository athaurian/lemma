---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q174"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.4, Exercise Set 5.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es54"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q174.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 344 / book p. 330)"
rubric_files: []
has_diagram: false
---

## Problem

(a) Solve the system
$$\begin{aligned} y_1' &= 4y_1 + y_3 \\ y_2' &= -2y_1 + y_2 \\ y_3' &= -2y_1 + y_3 \end{aligned}$$
(b) Find the solution that satisfies the initial conditions $y_1(0) = -1$, $y_2(0) = 1$, $y_3(0) = 0$.

## Hint

Build the $3 \times 3$ coefficient matrix, find its eigenvalues and a basis of eigenvectors, and write the general solution as a combination of the three $e^{\lambda x}\mathbf{p}$ terms.

## Solution

The coefficient matrix is
$$A = \begin{bmatrix} 4 & 0 & 1 \\ -2 & 1 & 0 \\ -2 & 0 & 1 \end{bmatrix}.$$
Expanding $\det(\lambda I - A)$ gives
$$\det(\lambda I - A) = \begin{vmatrix} \lambda - 4 & 0 & -1 \\ 2 & \lambda - 1 & 0 \\ 2 & 0 & \lambda - 1 \end{vmatrix} = (\lambda - 1)\big[(\lambda - 4)(\lambda - 1) - 2\big] = (\lambda - 1)(\lambda - 2)(\lambda - 3),$$
so the eigenvalues are $\lambda_1 = 2$, $\lambda_2 = 3$, and $\lambda_3 = 1$.

Eigenvectors:
- For $\lambda_1 = 2$: $(2I - A) = \begin{bmatrix} -2 & 0 & -1 \\ 2 & -1 & 0 \\ 2 & 0 & 1 \end{bmatrix}$ gives $p_3 = -2p_1$ and $p_2 = -2p_1$, so $\mathbf{p}_1 = (1, -2, -2)^T$.
- For $\lambda_2 = 3$: $(3I - A) = \begin{bmatrix} -1 & 0 & -1 \\ 2 & 2 & 0 \\ 2 & 0 & 2 \end{bmatrix}$ gives $p_3 = -p_1$ and $p_2 = -p_1$, so $\mathbf{p}_2 = (1, -1, -1)^T$.
- For $\lambda_3 = 1$: $(I - A) = \begin{bmatrix} -3 & 0 & -1 \\ 2 & 0 & 0 \\ 2 & 0 & 0 \end{bmatrix}$ gives $p_1 = p_3 = 0$ with $p_2$ free, so $\mathbf{p}_3 = (0, 1, 0)^T$.

Hence the general solution is
$$\mathbf{y} = c_1 e^{2x}\begin{bmatrix} 1 \\ -2 \\ -2 \end{bmatrix} + c_2 e^{3x}\begin{bmatrix} 1 \\ -1 \\ -1 \end{bmatrix} + c_3 e^{x}\begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix},$$
that is,
$$y_1 = c_1 e^{2x} + c_2 e^{3x}, \qquad y_2 = -2c_1 e^{2x} - c_2 e^{3x} + c_3 e^{x}, \qquad y_3 = -2c_1 e^{2x} - c_2 e^{3x}.$$

(b) Set $x = 0$:
$$y_1(0) = c_1 + c_2 = -1, \qquad y_2(0) = -2c_1 - c_2 + c_3 = 1, \qquad y_3(0) = -2c_1 - c_2 = 0.$$
The last equation gives $c_2 = -2c_1$, and substituting in the first, $c_1 - 2c_1 = -1$, so $c_1 = 1$ and $c_2 = -2$. Then the second equation gives $-2 + 2 + c_3 = 1$, so $c_3 = 1$. The solution is
$$y_1 = e^{2x} - 2e^{3x}, \qquad y_2 = e^{x} - 2e^{2x} + 2e^{3x}, \qquad y_3 = -2e^{2x} + 2e^{3x}.$$
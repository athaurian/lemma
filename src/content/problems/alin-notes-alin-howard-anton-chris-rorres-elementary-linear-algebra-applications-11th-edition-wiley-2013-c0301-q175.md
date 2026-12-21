---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q175"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.4, Exercise Set 5.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es54"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q175.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 344 / book p. 330)"
rubric_files: []
has_diagram: false
---

## Problem

Solve the system
$$\begin{aligned} y_1' &= 4y_1 + 2y_2 + 2y_3 \\ y_2' &= 2y_1 + 4y_2 + 2y_3 \\ y_3' &= 2y_1 + 2y_2 + 4y_3 \end{aligned}$$

## Hint

The coefficient matrix is symmetric and every row has the same sum, which gives one eigenvalue with eigenvector $(1,1,1)$ immediately. The eigenspace for the other eigenvalue is the plane perpendicular to it.

## Solution

The coefficient matrix is
$$A = \begin{bmatrix} 4 & 2 & 2 \\ 2 & 4 & 2 \\ 2 & 2 & 4 \end{bmatrix}.$$
Each row sums to $8$, so
$$A\begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 8 \\ 8 \\ 8 \end{bmatrix} = 8\begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix},$$
which shows that $\lambda_1 = 8$ is an eigenvalue with eigenvector $\mathbf{p}_1 = (1,1,1)^T$.

For $\lambda = 2$,
$$2I - A = \begin{bmatrix} -2 & -2 & -2 \\ -2 & -2 & -2 \\ -2 & -2 & -2 \end{bmatrix},$$
a matrix of rank $1$. Its null space has dimension $2$, the plane $p_1 + p_2 + p_3 = 0$, so $\lambda = 2$ is an eigenvalue of geometric multiplicity $2$. Since the multiplicities $2 + 1$ already account for all three eigenvalues, the characteristic polynomial is $(\lambda - 2)^2(\lambda - 8)$.

A basis for the eigenspace of $\lambda = 2$ is $\mathbf{p}_2 = (1,-1,0)^T$ and $\mathbf{p}_3 = (1,0,-1)^T$. Hence the general solution is
$$\mathbf{y} = c_1 e^{8x}\begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix} + c_2 e^{2x}\begin{bmatrix} 1 \\ -1 \\ 0 \end{bmatrix} + c_3 e^{2x}\begin{bmatrix} 1 \\ 0 \\ -1 \end{bmatrix},$$
that is,
$$y_1 = c_1 e^{8x} + (c_2 + c_3)e^{2x}, \qquad y_2 = c_1 e^{8x} - c_2 e^{2x}, \qquad y_3 = c_1 e^{8x} - c_3 e^{2x}.$$
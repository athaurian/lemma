---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q173"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.4, Exercise Set 5.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es54"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q173.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 344 / book p. 330)"
rubric_files: []
has_diagram: false
---

## Problem

(a) Solve the system
$$\begin{aligned} y_1' &= y_1 + 3y_2 \\ y_2' &= 4y_1 + 5y_2 \end{aligned}$$
(b) Find the solution that satisfies the conditions $y_1(0) = 2$, $y_2(0) = 1$.

## Hint

The coefficient matrix has distinct eigenvalues, so the solution is a combination of two exponential terms $e^{\lambda x}\mathbf{p}$, one for each eigenvalue-eigenvector pair.

## Solution

The coefficient matrix is $A = \begin{bmatrix} 1 & 3 \\ 4 & 5 \end{bmatrix}$. Its characteristic polynomial is
$$\det(\lambda I - A) = \begin{vmatrix} \lambda - 1 & -3 \\ -4 & \lambda - 5 \end{vmatrix} = (\lambda - 1)(\lambda - 5) - 12 = \lambda^2 - 6\lambda - 7 = (\lambda - 7)(\lambda + 1),$$
so the eigenvalues are $\lambda_1 = 7$ and $\lambda_2 = -1$.

For $\lambda_1 = 7$:
$$(7I - A)\mathbf{p} = \begin{bmatrix} 6 & -3 \\ -4 & 2 \end{bmatrix}\begin{bmatrix} p_1 \\ p_2 \end{bmatrix} = \mathbf{0} \implies p_2 = 2p_1, \qquad \mathbf{p}_1 = \begin{bmatrix} 1 \\ 2 \end{bmatrix}.$$

For $\lambda_2 = -1$:
$$(-I - A)\mathbf{p} = \begin{bmatrix} -2 & -3 \\ -4 & -6 \end{bmatrix}\begin{bmatrix} p_1 \\ p_2 \end{bmatrix} = \mathbf{0} \implies 2p_1 + 3p_2 = 0, \qquad \mathbf{p}_2 = \begin{bmatrix} -3 \\ 2 \end{bmatrix}.$$

Hence
$$\mathbf{y} = c_1 e^{7x}\begin{bmatrix} 1 \\ 2 \end{bmatrix} + c_2 e^{-x}\begin{bmatrix} -3 \\ 2 \end{bmatrix},$$
that is,
$$y_1 = c_1 e^{7x} - 3c_2 e^{-x}, \qquad y_2 = 2c_1 e^{7x} + 2c_2 e^{-x}.$$
Differentiating and substituting back confirms both equations.

(b) Set $x = 0$:
$$y_1(0) = c_1 - 3c_2 = 2, \qquad y_2(0) = 2c_1 + 2c_2 = 1.$$
From the first equation $c_1 = 2 + 3c_2$. Substituting in the second gives $2(2 + 3c_2) + 2c_2 = 1$. This simplifies to $4 + 8c_2 = 1$, hence $c_2 = -3/8$ and $c_1 = 2 - 9/8 = 7/8$. The solution is
$$y_1 = \tfrac{7}{8} e^{7x} + \tfrac{9}{8} e^{-x}, \qquad y_2 = \tfrac{7}{4} e^{7x} - \tfrac{3}{4} e^{-x}.$$
Indeed $y_1(0) = \tfrac{7}{8} + \tfrac{9}{8} = 2$ and $y_2(0) = \tfrac{7}{4} - \tfrac{3}{4} = 1$.
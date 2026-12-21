---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q172"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.4, Exercise Set 5.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es54"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q172.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 344 / book p. 330)"
rubric_files: []
has_diagram: false
---

## Problem

(a) Solve the system
$$\begin{aligned} y_1' &= y_1 + 4y_2 \\ y_2' &= 2y_1 + 3y_2 \end{aligned}$$
(b) Find the solution that satisfies the initial conditions $y_1(0) = 0$, $y_2(0) = 0$.

## Hint

Write the system as $\mathbf{y}' = A\mathbf{y}$. Every solution is a combination of the basic solutions $e^{\lambda x}\mathbf{p}$, where $\lambda$ is an eigenvalue of $A$ and $\mathbf{p}$ is a corresponding eigenvector.

## Solution

The coefficient matrix is $A = \begin{bmatrix} 1 & 4 \\ 2 & 3 \end{bmatrix}$, so the system is $\mathbf{y}' = A\mathbf{y}$. A vector of the form $\mathbf{y} = e^{\lambda x}\mathbf{p}$ is a solution exactly when $A\mathbf{p} = \lambda\mathbf{p}$, so first find the eigenvalues and eigenvectors of $A$.

$$\det(\lambda I - A) = \begin{vmatrix} \lambda - 1 & -4 \\ -2 & \lambda - 3 \end{vmatrix} = (\lambda - 1)(\lambda - 3) - 8 = \lambda^2 - 4\lambda - 5 = (\lambda - 5)(\lambda + 1).$$

The eigenvalues are $\lambda_1 = 5$ and $\lambda_2 = -1$.

For $\lambda_1 = 5$:
$$(5I - A)\mathbf{p} = \begin{bmatrix} 4 & -4 \\ -2 & 2 \end{bmatrix}\begin{bmatrix} p_1 \\ p_2 \end{bmatrix} = \mathbf{0} \implies p_1 = p_2, \qquad \mathbf{p}_1 = \begin{bmatrix} 1 \\ 1 \end{bmatrix}.$$

For $\lambda_2 = -1$:
$$(-I - A)\mathbf{p} = \begin{bmatrix} -2 & -4 \\ -2 & -4 \end{bmatrix}\begin{bmatrix} p_1 \\ p_2 \end{bmatrix} = \mathbf{0} \implies p_1 = -2p_2, \qquad \mathbf{p}_2 = \begin{bmatrix} 2 \\ -1 \end{bmatrix}.$$

Hence the general solution is
$$\mathbf{y} = c_1 e^{5x}\begin{bmatrix} 1 \\ 1 \end{bmatrix} + c_2 e^{-x}\begin{bmatrix} 2 \\ -1 \end{bmatrix},$$
that is,
$$y_1 = c_1 e^{5x} + 2c_2 e^{-x}, \qquad y_2 = c_1 e^{5x} - c_2 e^{-x}.$$

Substituting back confirms the answer: $y_1' = 5c_1 e^{5x} - 2c_2 e^{-x} = y_1 + 4y_2$ and $y_2' = 5c_1 e^{5x} + c_2 e^{-x} = 2y_1 + 3y_2$.

(b) Set $x = 0$:
$$y_1(0) = c_1 + 2c_2 = 0, \qquad y_2(0) = c_1 - c_2 = 0.$$
Subtracting the second equation from the first gives $3c_2 = 0$, so $c_2 = 0$ and then $c_1 = 0$. The solution satisfying the initial conditions is the zero solution
$$y_1(x) = 0, \qquad y_2(x) = 0.$$
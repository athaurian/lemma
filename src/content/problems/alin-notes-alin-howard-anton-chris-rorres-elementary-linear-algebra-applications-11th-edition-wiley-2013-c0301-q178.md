---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q178"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.4, Exercise Set 5.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es54"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q178.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 344 / book p. 330)"
rubric_files: []
has_diagram: false
---

## Problem

Sometimes it is possible to solve a single higher-order linear differential equation with constant coefficients by expressing it as a system and applying the methods of this section. For the differential equation $y'' - y' - 6y = 0$, show that the substitutions $y_1 = y$ and $y_2 = y'$ lead to the system
$$\begin{aligned} y_1' &= y_2 \\ y_2' &= 6y_1 + y_2 \end{aligned}$$
Solve this system, and use the result to solve the original differential equation.

## Hint

The first equation is just the definition $y_2 = y_1'$, and the second comes from solving the original equation for $y''$. Then apply the eigenvalue method to the $2 \times 2$ system.

## Solution

With $y_1 = y$ and $y_2 = y'$,
$$y_1' = y' = y_2,$$
and from $y'' = y' + 6y$,
$$y_2' = y'' = y' + 6y = y_2 + 6y_1.$$
So the system is
$$\mathbf{y}' = A\mathbf{y}, \qquad A = \begin{bmatrix} 0 & 1 \\ 6 & 1 \end{bmatrix}.$$

The characteristic polynomial is
$$\det(\lambda I - A) = \begin{vmatrix} \lambda & -1 \\ -6 & \lambda - 1 \end{vmatrix} = \lambda(\lambda - 1) - 6 = \lambda^2 - \lambda - 6 = (\lambda - 3)(\lambda + 2),$$
so the eigenvalues are $\lambda_1 = 3$ and $\lambda_2 = -2$.

For $\lambda_1 = 3$: $(3I - A) = \begin{bmatrix} 3 & -1 \\ -6 & 2 \end{bmatrix}$ gives $p_2 = 3p_1$, so $\mathbf{p}_1 = (1,3)^T$.

For $\lambda_2 = -2$: $(-2I - A) = \begin{bmatrix} -2 & -1 \\ -6 & -3 \end{bmatrix}$ gives $p_2 = -2p_1$, so $\mathbf{p}_2 = (1,-2)^T$.

Therefore
$$\begin{aligned} y_1 &= c_1 e^{3x} + c_2 e^{-2x}, \\ y_2 &= 3c_1 e^{3x} - 2c_2 e^{-2x}. \end{aligned}$$

Since $y = y_1$, the original differential equation has the solution
$$y = c_1 e^{3x} + c_2 e^{-2x}.$$
Note that $y_2 = 3c_1 e^{3x} - 2c_2 e^{-2x}$ is indeed the derivative of $y$. Substituting back,
$$y'' - y' - 6y = (9c_1 e^{3x} + 4c_2 e^{-2x}) - (3c_1 e^{3x} - 2c_2 e^{-2x}) - 6(c_1 e^{3x} + c_2 e^{-2x}) = 0.$$
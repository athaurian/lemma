---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q180"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.4, Exercise Set 5.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es54"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q180.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 345 / book p. 331)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 7"
    id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q178"
has_diagram: false
---

## Problem

Explain how you might use the procedure in Exercise 7 to solve
$$y''' - 6y'' + 11y' - 6y = 0.$$
Use that procedure to solve the equation.

## Hint

Generalize Exercise 7 to third order. Set $y_1 = y$, $y_2 = y'$ and $y_3 = y''$. Then express $y'''$ from the equation. The resulting $3 \times 3$ system has a companion coefficient matrix whose eigenvalues are the roots of the characteristic equation.

## Solution

Following the procedure of Exercise 7, introduce the new unknown functions
$$y_1 = y, \qquad y_2 = y', \qquad y_3 = y''.$$
The first two derivatives give $y_1' = y_2$ and $y_2' = y_3$, and solving the original equation for $y'''$ gives
$$y_3' = y''' = 6y'' - 11y' + 6y = 6y_3 - 11y_2 + 6y_1.$$
So the third-order equation is equivalent to the first-order system
$$\mathbf{y}' = A\mathbf{y}, \qquad A = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 6 & -11 & 6 \end{bmatrix}.$$

The characteristic polynomial of $A$ is
$$\det(\lambda I - A) = \begin{vmatrix} \lambda & -1 & 0 \\ 0 & \lambda & -1 \\ -6 & 11 & \lambda - 6 \end{vmatrix} = \lambda^3 - 6\lambda^2 + 11\lambda - 6 = (\lambda - 1)(\lambda - 2)(\lambda - 3),$$
so the eigenvalues are $\lambda_1 = 1$, $\lambda_2 = 2$, $\lambda_3 = 3$.

Eigenvectors:
- For $\lambda_1 = 1$: $(I - A) = \begin{bmatrix} 1 & -1 & 0 \\ 0 & 1 & -1 \\ -6 & 11 & -5 \end{bmatrix}$ gives $p_1 = p_2 = p_3$, so $\mathbf{p}_1 = (1,1,1)^T$.
- For $\lambda_2 = 2$: $(2I - A) = \begin{bmatrix} 2 & -1 & 0 \\ 0 & 2 & -1 \\ -6 & 11 & -4 \end{bmatrix}$ gives $p_2 = 2p_1$ and $p_3 = 2p_2 = 4p_1$, so $\mathbf{p}_2 = (1,2,4)^T$.
- For $\lambda_3 = 3$: $(3I - A) = \begin{bmatrix} 3 & -1 & 0 \\ 0 & 3 & -1 \\ -6 & 11 & -3 \end{bmatrix}$ gives $p_2 = 3p_1$ and $p_3 = 3p_2 = 9p_1$, so $\mathbf{p}_3 = (1,3,9)^T$.

Therefore
$$\begin{aligned} y_1 &= c_1 e^{x} + c_2 e^{2x} + c_3 e^{3x}, \\ y_2 &= c_1 e^{x} + 2c_2 e^{2x} + 3c_3 e^{3x}, \\ y_3 &= c_1 e^{x} + 4c_2 e^{2x} + 9c_3 e^{3x}. \end{aligned}$$

Since $y = y_1$, the solution of the original equation is
$$y = c_1 e^{x} + c_2 e^{2x} + c_3 e^{3x}.$$
This is consistent with the system, because $y_2 = y'$ and $y_3 = y''$. Substituting into the original equation,
$$y''' - 6y'' + 11y' - 6y = c_1(1 - 6 + 11 - 6)e^{x} + c_2(8 - 24 + 22 - 6)e^{2x} + c_3(27 - 54 + 33 - 6)e^{3x} = 0.$$
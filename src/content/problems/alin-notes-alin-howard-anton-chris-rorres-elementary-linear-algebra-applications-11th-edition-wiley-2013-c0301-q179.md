---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q179"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.4, Exercise Set 5.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es54"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q179.py"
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

Use the procedure in Exercise 7 to solve $y'' + y' - 12y = 0$.

## Hint

Set $y_1 = y$ and $y_2 = y'$ to turn the second-order equation into a first-order system. Then solve it by eigenvalues and read $y$ off as $y_1$.

## Solution

Set $y_1 = y$ and $y_2 = y'$. Then
$$y_1' = y_2,$$
and from $y'' = -y' + 12y$,
$$y_2' = y'' = -y_2 + 12y_1.$$
So the system is
$$\mathbf{y}' = A\mathbf{y}, \qquad A = \begin{bmatrix} 0 & 1 \\ 12 & -1 \end{bmatrix}.$$

The characteristic polynomial is
$$\det(\lambda I - A) = \begin{vmatrix} \lambda & -1 \\ -12 & \lambda + 1 \end{vmatrix} = \lambda(\lambda + 1) - 12 = \lambda^2 + \lambda - 12 = (\lambda - 3)(\lambda + 4),$$
so the eigenvalues are $\lambda_1 = 3$ and $\lambda_2 = -4$.

For $\lambda_1 = 3$: $(3I - A) = \begin{bmatrix} 3 & -1 \\ -12 & 4 \end{bmatrix}$ gives $p_2 = 3p_1$, so $\mathbf{p}_1 = (1,3)^T$.

For $\lambda_2 = -4$: $(-4I - A) = \begin{bmatrix} -4 & -1 \\ -12 & -3 \end{bmatrix}$ gives $p_2 = -4p_1$, so $\mathbf{p}_2 = (1,-4)^T$.

Therefore
$$\begin{aligned} y_1 &= c_1 e^{3x} + c_2 e^{-4x}, \\ y_2 &= 3c_1 e^{3x} - 4c_2 e^{-4x}. \end{aligned}$$

Since $y = y_1$, the solution of the original differential equation is
$$y = c_1 e^{3x} + c_2 e^{-4x}.$$
Substituting back, $y'' + y' - 12y = (9c_1 e^{3x} + 16c_2 e^{-4x}) + (3c_1 e^{3x} - 4c_2 e^{-4x}) - 12(c_1 e^{3x} + c_2 e^{-4x}) = 0$.
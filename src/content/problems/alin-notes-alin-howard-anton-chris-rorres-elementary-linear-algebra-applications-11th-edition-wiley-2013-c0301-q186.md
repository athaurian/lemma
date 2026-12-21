---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q186"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.4, Exercise Set 5.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es54"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "linear-transformations"
  - "eigenvalues-and-eigenvectors"
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q186.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 345 / book p. 331)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 7"
    id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q178"
  - kind: problem
    label: "Exercise 9"
    id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q180"
has_diagram: false
---

## Problem

In Exercises 14-15, a mapping
$$L : C^\infty(-\infty, \infty) \to C^\infty(-\infty, \infty)$$
is given.

(a) Show that $L$ is a linear operator.

(b) Use the ideas in Exercises 7 and 9 to solve the differential equation $L(y) = 0$.

15. $L(y) = y''' - 2y'' - y' + 2y$

## Hint

For (a), use the linearity of differentiation. For (b), set $y_1 = y$, $y_2 = y'$, $y_3 = y''$ and solve the resulting $3 \times 3$ system by eigenvalues, as in Exercise 9.

## Solution

(a) Let $y_1, y_2 \in C^\infty(-\infty,\infty)$ and let $c_1, c_2$ be scalars. Differentiating term by term,
$$\begin{aligned} L(c_1y_1 + c_2y_2) &= (c_1y_1 + c_2y_2)''' - 2(c_1y_1 + c_2y_2)'' - (c_1y_1 + c_2y_2)' + 2(c_1y_1 + c_2y_2) \\ &= c_1(y_1''' - 2y_1'' - y_1' + 2y_1) + c_2(y_2''' - 2y_2'' - y_2' + 2y_2) \\ &= c_1L(y_1) + c_2L(y_2). \end{aligned}$$
Also $L(0) = 0$, so $L$ is a linear operator.

(b) Set $y_1 = y$, $y_2 = y'$, $y_3 = y''$. Then
$$y_1' = y_2, \qquad y_2' = y_3, \qquad y_3' = y''' = 2y'' + y' - 2y = 2y_3 + y_2 - 2y_1,$$
so $L(y) = 0$ is equivalent to
$$\mathbf{y}' = A\mathbf{y}, \qquad A = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ -2 & 1 & 2 \end{bmatrix}.$$
The characteristic polynomial is
$$\det(\lambda I - A) = \begin{vmatrix} \lambda & -1 & 0 \\ 0 & \lambda & -1 \\ 2 & -1 & \lambda - 2 \end{vmatrix} = \lambda^3 - 2\lambda^2 - \lambda + 2 = (\lambda - 1)(\lambda + 1)(\lambda - 2),$$
so the eigenvalues are $\lambda_1 = 1$, $\lambda_2 = -1$, $\lambda_3 = 2$.

Eigenvectors:
- For $\lambda_1 = 1$: $(I - A) = \begin{bmatrix} 1 & -1 & 0 \\ 0 & 1 & -1 \\ 2 & -1 & -1 \end{bmatrix}$ gives $p_1 = p_2 = p_3$, so $\mathbf{p}_1 = (1,1,1)^T$.
- For $\lambda_2 = -1$: $(-I - A) = \begin{bmatrix} -1 & -1 & 0 \\ 0 & -1 & -1 \\ 2 & -1 & -3 \end{bmatrix}$ gives $p_2 = -p_1$ and $p_3 = p_1$, so $\mathbf{p}_2 = (1,-1,1)^T$.
- For $\lambda_3 = 2$: $(2I - A) = \begin{bmatrix} 2 & -1 & 0 \\ 0 & 2 & -1 \\ 2 & -1 & 0 \end{bmatrix}$ gives $p_2 = 2p_1$ and $p_3 = 2p_2 = 4p_1$, so $\mathbf{p}_3 = (1,2,4)^T$.

Therefore
$$\begin{aligned} y_1 &= c_1 e^{x} + c_2 e^{-x} + c_3 e^{2x}, \\ y_2 &= c_1 e^{x} - c_2 e^{-x} + 2c_3 e^{2x}, \\ y_3 &= c_1 e^{x} + c_2 e^{-x} + 4c_3 e^{2x}. \end{aligned}$$
Since $y = y_1$,
$$y = c_1 e^{x} + c_2 e^{-x} + c_3 e^{2x}.$$
Equivalently, this is the solution set of the characteristic equation $\lambda^3 - 2\lambda^2 - \lambda + 2 = 0$. Substituting back, $L(y) = c_1(1 - 2 - 1 + 2)e^x + c_2(-1 - 2 + 1 + 2)e^{-x} + c_3(8 - 8 - 2 + 2)e^{2x} = 0$.
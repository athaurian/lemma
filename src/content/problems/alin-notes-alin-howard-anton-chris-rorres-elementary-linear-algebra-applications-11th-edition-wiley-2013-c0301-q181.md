---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q181"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.4, Exercise Set 5.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es54"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q181.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 345 / book p. 331)"
rubric_files: []
has_diagram: false
---

## Problem

Solve the nondiagonalizable system
$$\begin{aligned} y_1' &= y_1 + y_2 \\ y_2' &= y_2 \end{aligned}$$
[Hint: Solve the second equation for $y_2$, substitute in the first equation, and then multiply both sides of the resulting equation by $e^{-x}$.]

## Hint

The second equation involves only $y_2$, so solve it first. The first equation then becomes a scalar first-order linear equation for $y_1$, and $e^{-x}$ is its integrating factor.

## Solution

From $y_2' = y_2$ we get
$$y_2 = c_2 e^{x}.$$
Substituting into the first equation,
$$y_1' = y_1 + c_2 e^{x}, \qquad \text{that is,} \qquad y_1' - y_1 = c_2 e^{x}.$$
Multiplying both sides by $e^{-x}$,
$$e^{-x}y_1' - e^{-x}y_1 = c_2, \qquad \text{that is,} \qquad (e^{-x}y_1)' = c_2.$$
Integrating,
$$e^{-x}y_1 = c_1 + c_2 x,$$
so
$$y_1 = c_1 e^{x} + c_2 x e^{x}.$$
The general solution is therefore
$$\begin{bmatrix} y_1 \\ y_2 \end{bmatrix} = c_1 e^{x}\begin{bmatrix} 1 \\ 0 \end{bmatrix} + c_2 e^{x}\begin{bmatrix} x \\ 1 \end{bmatrix}.$$
Substituting back: $y_1' = c_1 e^x + c_2(1 + x)e^x = y_1 + y_2$ and $y_2' = c_2 e^x = y_2$.

The coefficient matrix $A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$ has the single eigenvalue $1$ with eigenspace spanned by $(1,0)^T$, so it is not diagonalizable. The factor $x$ in the second term is what replaces the missing second eigenvector.
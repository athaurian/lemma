---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q50"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.7, Exercise Set 10.7"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es107"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q50.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 600 / book p. 586)"
rubric_files: []
has_diagram: false
---

## Problem

1. For the following exchange matrices, find nonnegative price vectors that satisfy the equilibrium condition (3).

(a) $\begin{bmatrix} 1/2 & 1/3 \\ 1/2 & 2/3 \end{bmatrix}$

(b) $\begin{bmatrix} 1/2 & 0 & 1/2 \\ 1/3 & 0 & 1/2 \\ 1/6 & 1 & 0 \end{bmatrix}$

(c) $\begin{bmatrix} .35 & .50 & .30 \\ .25 & .20 & .30 \\ .40 & .30 & .40 \end{bmatrix}$

## Hint

The equilibrium condition is $Ep = p$, that is, $(I - E)p = 0$. Each exchange matrix has column sums equal to 1, so $I - E$ is singular and the null space contains a nonnegative vector.

## Solution

(a)
$$(I - E)p = \begin{bmatrix} 1/2 & -1/3 \\ -1/2 & 1/3 \end{bmatrix}\begin{bmatrix} p_1 \\ p_2 \end{bmatrix} = 0 \quad\Rightarrow\quad 3p_1 = 2p_2,$$
so $p = s(2, 3)$ with $s \ge 0$. Equivalently $p = (2/3, 1)$ times a scale factor.

(b)
$$(I - E)p = \begin{bmatrix} 1/2 & 0 & -1/2 \\ -1/3 & 1 & -1/2 \\ -1/6 & -1 & 1 \end{bmatrix}p = 0.$$
The first equation gives $p_1 = p_3$, the third gives $p_3 = \frac16 p_1 + p_2$, so $p_2 = \frac56 p_1$. Thus $p = s(1, 5/6, 1)$ for $s \ge 0$, for example $p = (6, 5, 6)$.

(c) Solving $(I - E)p = 0$ gives
$$p = s\begin{bmatrix} 78/79 \\ 54/79 \\ 1 \end{bmatrix} \approx s\begin{bmatrix} .987 \\ .684 \\ 1 \end{bmatrix}, \qquad s \ge 0.$$
In each part the price vector is nonnegative and determined up to a positive scale factor.

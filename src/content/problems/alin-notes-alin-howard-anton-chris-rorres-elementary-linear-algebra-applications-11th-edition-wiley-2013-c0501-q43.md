---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q43"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-ch8sup"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q43.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 503 / book p. 489)"
rubric_files: []
has_diagram: false
---

## Problem

(Calculus required) Let $J : P_n \to P_{n+1}$ be the integration transformation defined by
$$J(p) = \int_0^x (a_0 + a_1 t + \dots + a_n t^n)\, dt = a_0 x + \frac{a_1}{2}x^2 + \dots + \frac{a_n}{n+1}x^{n+1}$$
where $p = a_0 + a_1 x + \dots + a_n x^n$. Find the matrix for $J$ with respect to the standard bases for $P_n$ and $P_{n+1}$.

## Hint

The $k$-th column is the coordinate vector of $J(x^k)$ in the standard basis of $P_{n+1}$.

## Solution

The standard basis of $P_n$ is $1, x, \dots, x^n$ and that of $P_{n+1}$ is $1, x, \dots, x^{n+1}$. For $k = 0, 1, \dots, n$,
$$J(x^k) = \int_0^x t^k\, dt = \frac{x^{k+1}}{k+1}.$$
So the $k$-th column has $\frac{1}{k+1}$ in row $k+1$ and zeros elsewhere. The matrix is $(n+2) \times (n+1)$:
$$\begin{bmatrix} 0 & 0 & 0 & \cdots & 0 \\ 1 & 0 & 0 & \cdots & 0 \\ 0 & 1/2 & 0 & \cdots & 0 \\ 0 & 0 & 1/3 & \cdots & 0 \\ \vdots & \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & 0 & \cdots & 1/(n+1) \end{bmatrix}.$$

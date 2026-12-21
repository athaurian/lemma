---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.12 (Fractals)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1012"
question_number: 14
question_label: "T2"
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q14.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 653 / book p. 639)"
rubric_files: []
has_diagram: false
---

## Problem

Generalize the ideas involved in the Cantor set (in $R^{1}$), the Sierpinski carpet (in $R^{2}$), and the Menger sponge (in $R^{3}$) to $R^{n}$ by considering the set $S$ satisfying
$$S=\bigcup_{i=1}^{m_n}T_i(S)$$
with
$$T_i\left(\begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ \vdots \\ x_n \end{bmatrix}\right)=\frac{1}{3}\begin{bmatrix} 1 & 0 & 0 & \cdots & 0 \\ 0 & 1 & 0 & \cdots & 0 \\ 0 & 0 & 1 & \cdots & 0 \\ \vdots & \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & 0 & \cdots & 1 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ \vdots \\ x_n \end{bmatrix}+\begin{bmatrix} a_{1i} \\ a_{2i} \\ a_{3i} \\ \vdots \\ a_{ni} \end{bmatrix}$$
where each $a_{ki}$ equals $0$, $\frac{1}{3}$, or $\frac{2}{3}$, and no two of them ever equal $\frac{1}{3}$ at the same time. Use a computer to construct the set
$$\left\{\begin{bmatrix} a_{1i} \\ a_{2i} \\ \vdots \\ a_{ni} \end{bmatrix}\ \text{for}\ i=1,2,3,\ldots,m_n\right\}$$
thereby determining the value of $m_n$ for $n=2,3,4$. Then develop an expression for $m_n$.

## Hint

Count the offset vectors with no coordinate equal to $1/3$, plus those with exactly one coordinate equal to $1/3$.

## Solution

Each coordinate of $\mathbf{a}_i$ is one of $0$, $1/3$, $2/3$, and the condition says at most one coordinate may equal $1/3$. Splitting on how many coordinates equal $1/3$:

- no coordinate equal to $1/3$: $2$ choices per coordinate, so $2^{n}$ vectors.
- exactly one coordinate equal to $1/3$: choose its position in $n$ ways and fill the other $n-1$ coordinates with $0$ or $2/3$ in $2^{n-1}$ ways, so $n\,2^{n-1}$ vectors.

Hence
$$m_n=2^{n}+n\,2^{n-1}=(n+2)\,2^{n-1}.$$
For $n=2$ the formula gives $m_2=8$ (the Sierpinski carpet), for $n=3$ it gives $m_3=20$ (the Menger sponge), and for $n=4$ it gives $m_4=48$ (the four-dimensional generalization).

## Verification

The script `pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q14.py` enumerates the allowed offset vectors for $n=2,3,4$ by brute force and compares the counts with the formula.

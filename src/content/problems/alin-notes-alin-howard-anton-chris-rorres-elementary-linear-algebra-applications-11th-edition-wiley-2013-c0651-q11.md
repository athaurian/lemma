---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.12 (Fractals)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1012"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 653 / book p. 639)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 780, Answers to Exercises)"
---

## Problem

The two similitudes
$$T_1\begin{bmatrix} x \\ y \end{bmatrix}=\frac{1}{3}\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix}$$
and
$$T_2\begin{bmatrix} x \\ y \end{bmatrix}=\frac{1}{3}\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix}+\begin{bmatrix} 2/3 \\ 0 \end{bmatrix}$$
determine a fractal known as the **Cantor set**. Starting with the unit square region $U$ as an initial set, sketch the first four sets that Algorithm 1 determines. Also, find the Hausdorff dimension of the Cantor set. (This famous set was the first example that Hausdorff gave in his 1919 paper of a set whose Hausdorff dimension is not equal to its topological dimension.)

## Hint

Apply $\mathcal{J}(Q)=T_1(Q)\cup T_2(Q)$ repeatedly. Each step replaces every square by two squares of one third the side.

## Solution

With $U=[0,1]^{2}$,
$$\mathcal{J}(Q)=T_1(Q)\cup T_2(Q).$$
$T_1$ scales by $1/3$ about the origin, and $T_2$ scales by $1/3$ and shifts right by $2/3$. Starting from $S_0=U$:

- $S_1$: two squares of side $1/3$, at $[0,1/3]^{2}$ and $[2/3,1]\times[0,1/3]$.
- $S_2$: four squares of side $1/9$.
- $S_3$: eight squares of side $1/27$.
- $S_4$: sixteen squares of side $1/81$.

In the limit the $y$-coordinates shrink to $0$, and the $x$-coordinates form the middle-thirds Cantor set, so $S$ is the Cantor set on the $x$-axis.

With $k=2$ nonoverlapping copies and $s=1/3$,
$$d_H(S)=\frac{\ln 2}{\ln 3}\approx 0.6309,$$
which differs from the topological dimension $0$ of the totally disconnected Cantor set. It is therefore a fractal.

## Rubric Notes

Official answer key: $d_H(S)=\ln(2)/\ln(3)=0.6309\ldots$ The key's figure labels the five stages as initial set, first iterate, second iterate, third iterate, and fourth iterate.

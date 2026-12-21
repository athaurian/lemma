---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q25"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.13 (Chaos)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1013"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "linear-transformations"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 665 / book p. 651)"
rubric_files: []
---

## Problem

Show that $(0,0)$ is the only fixed point of Arnold's cat map by showing that the only solution of the equation
$$\begin{bmatrix} x_0 \\ y_0 \end{bmatrix}=\begin{bmatrix} 1 & 1 \\ 1 & 2 \end{bmatrix}\begin{bmatrix} x_0 \\ y_0 \end{bmatrix} \bmod 1$$
with $0\le x_0<1$ and $0\le y_0<1$ is $x_0=y_0=0$. [Hint: For appropriate nonnegative integers, $r$ and $s$, we can write
$$\begin{bmatrix} x_0 \\ y_0 \end{bmatrix}=\begin{bmatrix} 1 & 1 \\ 1 & 2 \end{bmatrix}\begin{bmatrix} x_0 \\ y_0 \end{bmatrix}-\begin{bmatrix} r \\ s \end{bmatrix}$$
for the preceding equation.]

## Hint

Rearrange to $\begin{bmatrix} 0 & 1 \\ 1 & 1 \end{bmatrix}\begin{bmatrix} x_0 \\ y_0 \end{bmatrix}=\begin{bmatrix} r \\ s \end{bmatrix}$ and use $0\le x_0,y_0<1$ to force $r=s=0$.

## Solution

By the hint, for some integers $r,s$,
$$\begin{bmatrix} x_0 \\ y_0 \end{bmatrix}=\begin{bmatrix} 1 & 1 \\ 1 & 2 \end{bmatrix}\begin{bmatrix} x_0 \\ y_0 \end{bmatrix}-\begin{bmatrix} r \\ s \end{bmatrix},$$
that is
$$\begin{bmatrix} 0 & 1 \\ 1 & 1 \end{bmatrix}\begin{bmatrix} x_0 \\ y_0 \end{bmatrix}=\begin{bmatrix} r \\ s \end{bmatrix}.$$
The first equation gives $y_0=r$ and the second gives $x_0+y_0=s$. Since $0\le y_0<1$ and $r$ is an integer, $r=0$, hence $y_0=0$. Then $x_0=s$ with $0\le x_0<1$ and $s$ an integer, so $s=0$ and $x_0=0$. Conversely $(0,0)$ clearly satisfies the equation. So $(0,0)$ is the only fixed point.

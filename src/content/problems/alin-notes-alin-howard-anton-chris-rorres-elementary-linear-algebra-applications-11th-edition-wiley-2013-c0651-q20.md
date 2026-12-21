---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q20"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.13 (Chaos)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1013"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "linear-transformations"
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 664 / book p. 650)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 781, Answers to Exercises)"
---

## Problem

An **Anosov automorphism** on $R^{2}$ is a mapping from the unit square $S$ onto $S$ of the form
$$\begin{bmatrix} x \\ y \end{bmatrix}\to\begin{bmatrix} a & b \\ c & d \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix} \bmod 1$$
in which (i) $a$, $b$, $c$, and $d$ are integers, (ii) the determinant of the matrix is $\pm 1$, and (iii) the eigenvalues of the matrix do not have magnitude $1$. It can be shown that all Anosov automorphisms are chaotic mappings.

(a) Show that Arnold's cat map is an Anosov automorphism.

(b) Which of the following are the matrices of an Anosov automorphism?
$$\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix},\quad \begin{bmatrix} 3 & 2 \\ 1 & 1 \end{bmatrix},\quad \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix},\quad \begin{bmatrix} 5 & 7 \\ 2 & 3 \end{bmatrix},\quad \begin{bmatrix} 6 & 2 \\ 5 & 2 \end{bmatrix}.$$

(c) Show that the following mapping of $S$ onto $S$ is not an Anosov automorphism.
$$\begin{bmatrix} x \\ y \end{bmatrix}\to\begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix} \bmod 1$$
What is the geometric effect of this transformation on $S$? Use your observation to show that the mapping is not a chaotic mapping by showing that all points in $S$ are periodic points.

## Hint

For each matrix check the three conditions in turn: integer entries, determinant $\pm 1$, and eigenvalues of magnitude different from 1.

## Solution

(a) For Arnold's cat map the matrix is $C=\begin{bmatrix} 1 & 1 \\ 1 & 2 \end{bmatrix}$. Its entries are integers, $\det C=2-1=1$, and its eigenvalues are
$$\lambda=\frac{3\pm\sqrt{5}}{2},$$
that is $2.618\ldots$ and $0.382\ldots$, both of magnitude different from $1$. So it is an Anosov automorphism.

(b) Check each matrix:

- $\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$: determinant $-1$, but the eigenvalues are $\pm 1$, of magnitude $1$. Not Anosov.
- $\begin{bmatrix} 3 & 2 \\ 1 & 1 \end{bmatrix}$: determinant $1$, eigenvalues $2\pm\sqrt{3}$, that is $3.732\ldots$ and $0.268\ldots$. Anosov.
- $\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$: determinant $1$, but the eigenvalues are both $1$. Not Anosov.
- $\begin{bmatrix} 5 & 7 \\ 2 & 3 \end{bmatrix}$: determinant $1$, eigenvalues $4\pm\sqrt{15}$, that is $7.873\ldots$ and $0.127\ldots$. Anosov.
- $\begin{bmatrix} 6 & 2 \\ 5 & 2 \end{bmatrix}$: determinant $12-10=2\neq\pm 1$. Not Anosov.

So only $\begin{bmatrix} 3 & 2 \\ 1 & 1 \end{bmatrix}$ and $\begin{bmatrix} 5 & 7 \\ 2 & 3 \end{bmatrix}$ are Anosov automorphisms.

(c) The matrix $A=\begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix}$ has determinant $1$, but its eigenvalues are $\pm i$, whose magnitude is $1$. Hence it is not an Anosov automorphism.

Geometrically, on the torus $S$, the map sends $(x,y)$ to $(y,-x) \bmod 1=(y,1-x)$ for $x\in(0,1)$. Writing points relative to the center $(1/2,1/2)$, with $u=x-1/2$ and $v=y-1/2$:
$$u'=y-\frac{1}{2}=v, \qquad v'=(1-x)-\frac{1}{2}=\frac{1}{2}-x=-u,$$
so $(u,v)\mapsto(v,-u)$, a rotation by $90^\circ$ clockwise about the center of $S$. Four iterations give the identity, so every point of $S$ has period $1$, $2$, or $4$. Since all points are periodic, no orbit is dense in $S$, so the mapping is not chaotic.

## Rubric Notes

Official answer key:

(b) The matrices of Anosov automorphisms are $\begin{bmatrix} 3 & 2 \\ 1 & 1 \end{bmatrix}$ and $\begin{bmatrix} 5 & 7 \\ 2 & 3 \end{bmatrix}$.

(c) The geometric effect of this transformation is to rotate each point in the interior of $S$ clockwise by $90^\circ$ about the center point $\begin{bmatrix} 1/2 \\ 1/2 \end{bmatrix}$ of $S$.

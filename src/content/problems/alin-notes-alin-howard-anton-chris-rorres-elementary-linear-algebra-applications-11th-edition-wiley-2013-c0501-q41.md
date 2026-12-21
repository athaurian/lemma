---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q41"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-ch8sup"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 503 / book p. 489)"
rubric_files: []
has_diagram: false
---

## Problem

(Calculus required) Let $D : P_n \to P_n$ be the differentiation operator $D(p) = p'$. Show that the matrix for $D$ relative to the basis $B = \{1, x, x^2, \dots, x^n\}$ is
$$\begin{bmatrix} 0 & 1 & 0 & 0 & \cdots & 0 \\ 0 & 0 & 2 & 0 & \cdots & 0 \\ 0 & 0 & 0 & 3 & \cdots & 0 \\ \vdots & \vdots & \vdots & \vdots & & \vdots \\ 0 & 0 & 0 & 0 & \cdots & n \\ 0 & 0 & 0 & 0 & \cdots & 0 \end{bmatrix}.$$

## Hint

Compute the image of each basis vector $x^k$ and read off its coordinates.

## Solution

For $k = 0, 1, \dots, n$,
$$D(x^k) = kx^{k-1},$$
with $D(1) = 0$. In the basis $B$, the coordinate vector of $kx^{k-1}$ is $k$ times the $(k-1)$-st standard vector. Thus the $k$-th column of the matrix has the single entry $k$ in row $k-1$ (for $k \ge 1$) and is zero for $k = 0$. These are exactly the columns of the displayed matrix, which has the numbers $1, 2, \dots, n$ on the superdiagonal and zeros elsewhere.

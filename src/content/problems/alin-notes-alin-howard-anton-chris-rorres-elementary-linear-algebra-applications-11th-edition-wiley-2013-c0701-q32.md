---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q32"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.20 (Internet Search Engines)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-ex1020"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 726 / book p. 712)"
rubric_files: []
has_diagram: false
---

## Problem

Show that the matrix $M$ in Equation (7) is a transition matrix. That is, its entries are nonnegative and its column sums are all equal to $1$. Also show that $M$ can be written as in Equation (8).

## Hint

$M = \delta B + \frac{1-\delta}{n}J$, where $B$ is a transition matrix and $J$ is the all-ones matrix. Use that each column of $B$ sums to $1$.

## Solution

By definition $M = \delta B + \frac{1-\delta}{n}J$, with $0 \le \delta < 1$ and $J$ the all-ones matrix.

Nonnegativity: every entry of $B$ is nonnegative, and $\delta \ge 0$, $(1-\delta)/n > 0$, so every entry of $M$ is nonnegative.

Column sums: fix a column $j$. The entries of column $j$ of $B$ sum to $1$ because $B$ was obtained by dividing each column of the adjacency matrix by the number of outgoing links on page $j$. The $j$th column of $J$ consists of $n$ ones. Hence the sum of column $j$ of $M$ is
$$\delta \cdot 1 + \frac{1-\delta}{n}\cdot n = \delta + (1-\delta) = 1.$$
Thus $M$ is a transition matrix, and the displayed equation
$$M = \delta B + \frac{1-\delta}{n}\begin{bmatrix} 1 & 1 & \cdots & 1 \\ 1 & 1 & \cdots & 1 \\ \vdots & \vdots & & \vdots \\ 1 & 1 & \cdots & 1 \end{bmatrix}$$
is exactly Equation (8).

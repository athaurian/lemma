---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q42"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-ch8sup"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q42.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 503 / book p. 489)"
rubric_files: []
has_diagram: false
---

## Problem

(Calculus required) It can be shown that for any real number $c$, the vectors
$$1, \quad x - c, \quad \frac{(x - c)^2}{2!}, \quad \dots, \quad \frac{(x - c)^n}{n!}$$
form a basis for $P_n$. Find the matrix for the differentiation operator of Exercise 23 with respect to this basis.

## Hint

Differentiate $\frac{(x-c)^k}{k!}$ and note that the result is the previous basis vector.

## Solution

The vectors $\frac{(x-c)^k}{k!}$ for $k = 0, 1, \dots, n$ have degrees $0, 1, \dots, n$, so they form a basis of $P_n$. For $k \ge 1$,
$$D\left(\frac{(x - c)^k}{k!}\right) = k\frac{(x - c)^{k-1}}{k!} = \frac{(x - c)^{k-1}}{(k-1)!},$$
and $D(1) = 0$. Hence the $k$-th column (numbered from $k = 0$) has a single $1$ in row $k - 1$, so the matrix is
$$\begin{bmatrix} 0 & 1 & 0 & \cdots & 0 \\ 0 & 0 & 1 & \cdots & 0 \\ \vdots & & & \ddots & \vdots \\ 0 & 0 & 0 & \cdots & 1 \\ 0 & 0 & 0 & \cdots & 0 \end{bmatrix},$$
the $(n+1) \times (n+1)$ matrix with ones on the superdiagonal and zeros elsewhere.

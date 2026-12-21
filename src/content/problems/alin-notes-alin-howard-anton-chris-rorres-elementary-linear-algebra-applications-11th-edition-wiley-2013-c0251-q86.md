---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q86"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.9 (Basic Matrix Transformations in R2 and R3)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 86
question_label: "4.9 Exercise 20"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 282 / book p. 268)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Based on Table 9, make a conjecture about the standard matrices for the compressions with factor $k$ in the directions of the coordinate axes in $\mathbb{R}^3$.

## Hint

In $\mathbb{R}^2$ a compression with factor $k$ in the $x$-direction multiplies only the $x$-coordinate by $k$. In $\mathbb{R}^3$ do the same for one coordinate at a time.

## Solution

In $\mathbb{R}^2$, the compression with factor $k$ in the $x$-direction has standard matrix $\begin{bmatrix} k & 0 \\ 0 & 1 \end{bmatrix}$ and the compression in the $y$-direction has $\begin{bmatrix} 1 & 0 \\ 0 & k \end{bmatrix}$. The natural conjecture in $\mathbb{R}^3$ is that the compression with factor $k$ in a coordinate direction multiplies that coordinate by $k$ and leaves the other two coordinates fixed:

$$x\text{-direction}: \begin{bmatrix} k & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}, \quad y\text{-direction}: \begin{bmatrix} 1 & 0 & 0 \\ 0 & k & 0 \\ 0 & 0 & 1 \end{bmatrix}, \quad z\text{-direction}: \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & k \end{bmatrix}.$$

For $0 < k < 1$ these are compressions, and for $k > 1$ they are expansions along the corresponding axis.

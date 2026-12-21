---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q60"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es91"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 514 / book p. 500)"
rubric_files: []
has_diagram: false
---

## Problem

Let $A\mathbf{x} = \mathbf{b}$ be a linear system of $n$ equations in $n$ unknowns, and assume that $A$ is an invertible matrix that can be reduced to row echelon form without row interchanges. How many additions and multiplications are required to solve the system by the method of Example 1?

## Hint

Count the operations in the $LU$-decomposition, in the forward substitution $L\mathbf{y} = \mathbf{b}$, and in the back substitution $U\mathbf{x} = \mathbf{y}$.

## Solution

Count the flops in each stage, treating divisions like multiplications and subtractions like additions.

$LU$-decomposition. At step $k$ ($k = 1, \dots, n-1$) there are $n-k$ rows below the pivot. Each needs one division for its multiplier, and then $n-k$ multiplications and $n-k$ additions to update the remaining entries. Thus
$$\text{multiplications/divisions} = \sum_{k=1}^{n-1}(n-k)(n-k+1) = \frac{n^3-n}{3},$$
$$\text{additions} = \sum_{k=1}^{n-1}(n-k)^2 = \frac{n(n-1)(2n-1)}{6}.$$

Forward substitution $L\mathbf{y} = \mathbf{b}$ ($L$ lower triangular with nonzero diagonal). Row $i$ needs $i-1$ multiplications, $i-1$ additions, and one division, so
$$\text{multiplications/divisions} = \frac{n(n+1)}{2}, \qquad \text{additions} = \frac{n(n-1)}{2}.$$

Back substitution $U\mathbf{x} = \mathbf{y}$ ($U$ upper triangular with 1's on the diagonal). Row $i$ needs $n-i$ multiplications and $n-i$ additions, so
$$\text{multiplications} = \frac{n(n-1)}{2}, \qquad \text{additions} = \frac{n(n-1)}{2}.$$

Totals:
$$\text{multiplications/divisions} = \frac{n^3-n}{3} + n^2, \qquad \text{additions} = \frac{n(n-1)(2n+5)}{6}.$$
For large $n$ both counts are of order $\frac{n^3}{3}$, so the whole computation takes about $\frac{2}{3}n^3$ flops.

---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q133"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.10 (Properties of Matrix Transformations)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 133
question_label: "4.10 Exercise 27"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 293 / book p. 279)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $A$ be an $n \times n$ matrix such that $\det(A) = 0$, and let $T: \mathbb{R}^n \to \mathbb{R}^n$ be multiplication by $A$.

(a) What can you say about the range of the matrix operator $T$? Give an example that illustrates your conclusion.

(b) What can you say about the number of vectors that $T$ maps into $\mathbf{0}$?

## Hint

$\det(A) = 0$ means $A$ is singular, so its nullity is at least one and its rank is less than $n$.

## Solution

**(a)** The range of $T$ is the column space of $A$, which has dimension $\operatorname{rank}(A) = n - \operatorname{nullity}(A) < n$. So the range is a proper subspace of $\mathbb{R}^n$, not all of $\mathbb{R}^n$. For example, with $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ the range is the $x$-axis.

**(b)** $T$ maps the entire null space of $A$ into $\mathbf{0}$, and the null space has dimension at least one, so infinitely many vectors are mapped into $\mathbf{0}$.

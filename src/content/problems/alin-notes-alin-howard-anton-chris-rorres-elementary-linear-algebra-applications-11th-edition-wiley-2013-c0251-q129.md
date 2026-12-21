---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q129"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.10 (Properties of Matrix Transformations)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 129
question_label: "4.10 Exercise 23"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q129.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 293 / book p. 279)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 23–24, let $T$ be multiplication by the matrix $A$. Find

(a) a basis for the range of $T$.
(b) a basis for the kernel of $T$.
(c) the rank and nullity of $T$.
(d) the rank and nullity of $A$.

$$A = \begin{bmatrix} 1 & -1 & 3 \\ 5 & 6 & -4 \\ 7 & 4 & 2 \end{bmatrix}$$

## Hint

Reduce $A$. The pivot columns of $A$ give a basis for the range, and solving $A\mathbf{x} = \mathbf{0}$ gives the kernel.

## Solution

The reduced row echelon form is

$$\begin{bmatrix} 1 & 0 & \tfrac{14}{11} \\ 0 & 1 & -\tfrac{19}{11} \\ 0 & 0 & 0 \end{bmatrix}.$$

**(a)** The pivot columns are columns 1 and 2 of $A$: $\{(1, 5, 7),\ (-1, 6, 4)\}$.

**(b)** From $x_1 = -\tfrac{14}{11}x_3$ and $x_2 = \tfrac{19}{11}x_3$, a kernel basis is $\{(-14, 19, 11)\}$.

**(c)** $\operatorname{rank}(T) = 2$, $\operatorname{nullity}(T) = 1$.

**(d)** $\operatorname{rank}(A) = 2$, $\operatorname{nullity}(A) = 1$.

---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q130"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.10 (Properties of Matrix Transformations)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 130
question_label: "4.10 Exercise 24"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q130.py"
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

$$A = \begin{bmatrix} 2 & 0 & -1 \\ 4 & 0 & -2 \\ 20 & 0 & 0 \end{bmatrix}$$

## Hint

The second column is zero, so the kernel contains $\mathbf{e}_2$. The rank is the number of pivot columns.

## Solution

The reduced row echelon form is

$$\begin{bmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}.$$

**(a)** The pivot columns are columns 1 and 3 of $A$: $\{(2, 4, 20),\ (-1, -2, 0)\}$.

**(b)** The kernel is $\{(0, 1, 0)\}$.

**(c)** $\operatorname{rank}(T) = 2$, $\operatorname{nullity}(T) = 1$.

**(d)** $\operatorname{rank}(A) = 2$, $\operatorname{nullity}(A) = 1$.

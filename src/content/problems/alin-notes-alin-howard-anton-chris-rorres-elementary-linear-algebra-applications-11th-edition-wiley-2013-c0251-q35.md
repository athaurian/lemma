---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q35"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.8 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 35
question_label: "4.8 Exercise 4"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q35.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 270 / book p. 256)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 3–6, the matrix $R$ is the reduced row echelon form of the matrix $A$.

(a) By inspection of the matrix $R$, find the rank and nullity of $A$.

(b) Confirm that the rank and nullity satisfy Formula (4).

(c) Find the number of leading variables and the number of parameters in the general solution of $A\mathbf{x} = \mathbf{0}$ without solving the system.

$$A = \begin{bmatrix} 2 & -1 & -3 \\ -1 & 2 & -3 \\ 1 & 1 & -6 \end{bmatrix}, \quad R = \begin{bmatrix} 1 & 0 & -3 \\ 0 & 1 & -3 \\ 0 & 0 & 0 \end{bmatrix}$$

## Hint

Count the leading 1's in $R$ for the rank and the non-pivot columns for the nullity.

## Solution

**(a)** $R$ has two leading 1's, so $\operatorname{rank}(A) = 2$. The third column has no leading 1, so $\operatorname{nullity}(A) = 1$.

**(b)** $\operatorname{rank}(A) + \operatorname{nullity}(A) = 2 + 1 = 3 = n$.

**(c)** There are two leading variables and one parameter.

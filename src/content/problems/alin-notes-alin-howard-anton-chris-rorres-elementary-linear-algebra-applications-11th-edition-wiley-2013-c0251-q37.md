---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q37"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.8 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 37
question_label: "4.8 Exercise 6"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q37.py"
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

$$A = \begin{bmatrix} 0 & 2 & 2 & 4 \\ 1 & 0 & -1 & -3 \\ 2 & 3 & 1 & 1 \\ -2 & 1 & 3 & -2 \end{bmatrix}, \quad R = \begin{bmatrix} 1 & 0 & -1 & 0 \\ 0 & 1 & 1 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 \end{bmatrix}$$

## Hint

The leading 1's of $R$ occur in columns 1, 2, and 4.

## Solution

**(a)** $R$ has three leading 1's, so $\operatorname{rank}(A) = 3$. Only column 3 is a non-pivot column, so $\operatorname{nullity}(A) = 1$.

**(b)** $\operatorname{rank}(A) + \operatorname{nullity}(A) = 3 + 1 = 4 = n$.

**(c)** There are three leading variables and one parameter.

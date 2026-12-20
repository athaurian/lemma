---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q61"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es14"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q61.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 64 / book p. 50)"
rubric_files: []
has_diagram: false
---

## Problem

If a polynomial $p(x)$ can be factored as a product of lower degree polynomials, say
$$p(x)=p_1(x)p_2(x)$$
and if $A$ is a square matrix, then it can be proved that
$$p(A)=p_1(A)p_2(A).$$
In Exercises 29-30, verify this statement for the stated matrix $A$ and polynomials
$$p(x)=x^2-9,\quad p_1(x)=x+3,\quad p_2(x)=x-3.$$

The matrix $A$ in Exercise 21.

## Hint

For $A=\begin{bmatrix}3&1\\2&1\end{bmatrix}$ compute $A^2-9I$ and $(A+3I)(A-3I)$ separately.

## Solution

$A^2=\begin{bmatrix}11&4\\8&3\end{bmatrix}$, so
$$p(A)=A^2-9I=\begin{bmatrix}2&4\\8&-6\end{bmatrix}.$$
Also
$$p_1(A)p_2(A)=(A+3I)(A-3I)=\begin{bmatrix}6&1\\2&4\end{bmatrix}\begin{bmatrix}0&1\\2&-2\end{bmatrix}=\begin{bmatrix}2&4\\8&-6\end{bmatrix}.$$
Both sides are equal.

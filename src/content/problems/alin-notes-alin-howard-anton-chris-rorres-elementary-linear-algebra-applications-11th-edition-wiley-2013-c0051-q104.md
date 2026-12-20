---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q104"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es15"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q104.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 73 / book p. 59)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9-10, first use Theorem 1.4.5 and then use the inversion algorithm to find $A^{-1}$, if it exists.

(a) $A=\begin{bmatrix}1&-5\\3&-16\end{bmatrix}$

(b) $A=\begin{bmatrix}6&4\\-3&-2\end{bmatrix}$

## Hint

Check the determinant $ad-bc$ first.

## Solution

(a) $\det A=-16+15=-1\neq0$, so $A^{-1}=\frac{1}{-1}\begin{bmatrix}-16&5\\-3&1\end{bmatrix}=\begin{bmatrix}16&-5\\3&-1\end{bmatrix}$. The inversion algorithm on $[A\mid I]$ gives the same result.

(b) $\det A=-12+12=0$, so $A$ has no inverse. Indeed $[A\mid I]$ reduces to a matrix with a zero row on the left.

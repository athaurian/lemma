---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q47"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es14"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q47.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 64 / book p. 50)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-18, use the given information to find $A$.
$$(7A)^{-1}=\begin{bmatrix}-3&7\\1&-2\end{bmatrix}$$

## Hint

Take inverses of both sides and then divide by $7$.

## Solution

Since $(7A)^{-1}=\frac17A^{-1}$, we have $A^{-1}=7\begin{bmatrix}-3&7\\1&-2\end{bmatrix}=\begin{bmatrix}-21&49\\7&-14\end{bmatrix}$. The determinant is $294-343=-49$, so
$$A=\frac{1}{-49}\begin{bmatrix}-14&-49\\-7&-21\end{bmatrix}=\begin{bmatrix}\frac27&1\\\frac17&\frac37\end{bmatrix}.$$

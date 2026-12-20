---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q35"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es14"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q35.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 63 / book p. 49)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 1"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 63
    excerpt: "$$A=\\begin{bmatrix}3&-1\\\\2&4\\end{bmatrix},\\quad B=\\begin{bmatrix}0&2\\\\1&-4\\end{bmatrix},\\quad C=\\begin{bmatrix}4&1\\\\-3&-2\\end{bmatrix},\\quad a=4,\\quad b=-7$$"
has_diagram: false
---

## Problem

In Exercises 3-4, verify that the matrices and scalars in Exercise 1 satisfy the stated properties.

(a) $(A^T)^T=A$
(b) $(AB)^T=B^TA^T$

## Hint

Use the matrices of Exercise 1 and compute both sides.

## Solution

(a) $A^T=\begin{bmatrix}3&2\\-1&4\end{bmatrix}$, so $(A^T)^T=\begin{bmatrix}3&-1\\2&4\end{bmatrix}=A$.

(b) $AB=\begin{bmatrix}-1&10\\4&-12\end{bmatrix}$, so $(AB)^T=\begin{bmatrix}-1&4\\10&-12\end{bmatrix}$, and $B^TA^T=\begin{bmatrix}0&1\\2&-4\end{bmatrix}\begin{bmatrix}3&2\\-1&4\end{bmatrix}=\begin{bmatrix}-1&4\\10&-12\end{bmatrix}$.

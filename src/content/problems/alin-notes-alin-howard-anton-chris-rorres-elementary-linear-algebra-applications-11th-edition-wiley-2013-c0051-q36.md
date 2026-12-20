---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q36"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es14"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q36.py"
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

(a) $(A+B)^T=A^T+B^T$
(b) $(aC)^T=aC^T$

## Hint

Use the matrices of Exercise 1 and compute both sides.

## Solution

(a) $A+B=\begin{bmatrix}3&1\\3&0\end{bmatrix}$, so $(A+B)^T=\begin{bmatrix}3&3\\1&0\end{bmatrix}$, and $A^T+B^T=\begin{bmatrix}3&2\\-1&4\end{bmatrix}+\begin{bmatrix}0&1\\2&-4\end{bmatrix}=\begin{bmatrix}3&3\\1&0\end{bmatrix}$.

(b) $aC=4\begin{bmatrix}4&1\\-3&-2\end{bmatrix}=\begin{bmatrix}16&4\\-12&-8\end{bmatrix}$, so $(aC)^T=\begin{bmatrix}16&-12\\4&-8\end{bmatrix}=4\begin{bmatrix}4&-3\\1&-2\end{bmatrix}=aC^T$.

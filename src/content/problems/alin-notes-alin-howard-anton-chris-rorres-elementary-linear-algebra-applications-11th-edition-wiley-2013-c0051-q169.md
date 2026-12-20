---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q169"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es17"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q169.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 87 / book p. 73)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11-12, compute the product by inspection.
$$\begin{bmatrix}1&0&0\\0&0&0\\0&0&3\end{bmatrix}\begin{bmatrix}2&0&0\\0&5&0\\0&0&0\end{bmatrix}\begin{bmatrix}0&0&0\\0&2&0\\0&0&1\end{bmatrix}$$

## Hint

Multiply the diagonal factors first.

## Solution

The first two factors give $\operatorname{diag}(2,0,0)$, and the third factor has a zero first row. Hence the product is the $3\times3$ zero matrix:
$$\begin{bmatrix}0&0&0\\0&0&0\\0&0&0\end{bmatrix}$$

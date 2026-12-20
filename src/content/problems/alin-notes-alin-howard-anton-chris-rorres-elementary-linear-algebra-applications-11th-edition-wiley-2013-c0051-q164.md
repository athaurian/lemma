---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q164"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es17"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q164.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 86 / book p. 72)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-6, find the product by inspection.
$$\begin{bmatrix}2&0&0\\0&-1&0\\0&0&4\end{bmatrix}\begin{bmatrix}4&-1&3\\1&2&0\\-5&1&-2\end{bmatrix}\begin{bmatrix}-3&0&0\\0&5&0\\0&0&2\end{bmatrix}$$

## Hint

Apply the diagonal factors one at a time, scaling rows on the left and columns on the right.

## Solution

The left factor scales the rows by $2,-1,4$ and the right factor scales the columns by $-3,5,2$:
$$\begin{bmatrix}2&0&0\\0&-1&0\\0&0&4\end{bmatrix}\begin{bmatrix}4&-1&3\\1&2&0\\-5&1&-2\end{bmatrix}\begin{bmatrix}-3&0&0\\0&5&0\\0&0&2\end{bmatrix}=\begin{bmatrix}-24&-10&12\\3&-10&0\\60&20&-16\end{bmatrix}$$

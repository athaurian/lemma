---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q172"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es17"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q172.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 87 / book p. 73)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13-14, compute the indicated quantity.
$$\begin{bmatrix}1&0\\0&-1\end{bmatrix}^{1000}$$

## Hint

The matrix is diagonal, so raise each diagonal entry to the power.

## Solution

$$\begin{bmatrix}1&0\\0&-1\end{bmatrix}^{1000}=\begin{bmatrix}1^{1000}&0\\0&(-1)^{1000}\end{bmatrix}=\begin{bmatrix}1&0\\0&1\end{bmatrix}=I_2$$

---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q44"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es14"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q44.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 64 / book p. 50)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11-14, verify that the equations are valid for the matrices in Exercises 5-8.
$$(A^{-1})^{-1}=A$$

## Hint

Invert $A^{-1}$ for $A=\begin{bmatrix}2&-3\\4&4\end{bmatrix}$.

## Solution

$A^{-1}=\begin{bmatrix}\frac15&\frac{3}{20}\\-\frac15&\frac{1}{10}\end{bmatrix}$ has determinant $\frac{1}{50}+\frac{3}{100}=\frac{1}{20}$, so
$$(A^{-1})^{-1}=\frac{1}{1/20}\begin{bmatrix}\frac{1}{10}&-\frac{3}{20}\\\frac15&\frac15\end{bmatrix}=\begin{bmatrix}2&-3\\4&4\end{bmatrix}=A.$$

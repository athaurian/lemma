---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q43"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es14"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q43.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 64 / book p. 50)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11-14, verify that the equations are valid for the matrices in Exercises 5-8.
$$(A^T)^{-1}=(A^{-1})^T$$

## Hint

Use $A=\begin{bmatrix}2&-3\\4&4\end{bmatrix}$ from Exercise 5 and compute both sides.

## Solution

For $A=\begin{bmatrix}2&-3\\4&4\end{bmatrix}$,
$$A^{-1}=\begin{bmatrix}\frac15&\frac{3}{20}\\-\frac15&\frac{1}{10}\end{bmatrix},\quad (A^{-1})^T=\begin{bmatrix}\frac15&-\frac15\\\frac{3}{20}&\frac{1}{10}\end{bmatrix},$$
and
$$A^T=\begin{bmatrix}2&4\\-3&4\end{bmatrix},\quad (A^T)^{-1}=\frac{1}{20}\begin{bmatrix}4&-4\\3&2\end{bmatrix}=\begin{bmatrix}\frac15&-\frac15\\\frac{3}{20}&\frac{1}{10}\end{bmatrix}.$$
Both sides are equal.

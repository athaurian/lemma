---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q55"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es14"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q55.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 64 / book p. 50)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 23-24, let
$$A=\begin{bmatrix}a&b\\c&d\end{bmatrix},\quad B=\begin{bmatrix}0&1\\0&0\end{bmatrix},\quad C=\begin{bmatrix}0&0\\1&0\end{bmatrix}.$$

Find all values of $a$, $b$, $c$, and $d$ (if any) for which the matrices $A$ and $B$ commute.

## Hint

Commuting means $AB=BA$. Multiply out both products and equate entries.

## Solution

$$AB=\begin{bmatrix}a&b\\c&d\end{bmatrix}\begin{bmatrix}0&1\\0&0\end{bmatrix}=\begin{bmatrix}0&a\\0&c\end{bmatrix},\quad BA=\begin{bmatrix}0&1\\0&0\end{bmatrix}\begin{bmatrix}a&b\\c&d\end{bmatrix}=\begin{bmatrix}c&d\\0&0\end{bmatrix}.$$
Equating entries gives $c=0$, $a=d$, and $c=0$. Thus $A$ and $B$ commute exactly when $a=d$ and $c=0$, with $b$ arbitrary.

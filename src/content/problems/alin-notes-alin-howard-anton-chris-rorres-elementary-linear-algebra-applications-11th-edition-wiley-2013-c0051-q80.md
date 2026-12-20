---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q80"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es14"
question_number: 48
question_label: "48"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q80.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 65 / book p. 51)"
rubric_files: []
has_diagram: false
---

## Problem

Show that the matrix
$$A=\begin{bmatrix}a&b\\c&d\end{bmatrix}$$
satisfies the equation
$$A^2-(a+d)A+(ad-bc)I=0$$

## Hint

Compute $A^2$ and collect entries.

## Solution

$$A^2=\begin{bmatrix}a^2+bc&ab+bd\\ac+cd&bc+d^2\end{bmatrix}.$$
Then
$$A^2-(a+d)A+(ad-bc)I=\begin{bmatrix}a^2+bc-(a+d)a+ad-bc&ab+bd-(a+d)b\\ac+cd-(a+d)c&bc+d^2-(a+d)d+ad-bc\end{bmatrix}=\begin{bmatrix}0&0\\0&0\end{bmatrix},$$
since each entry cancels.

---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q197"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es17"
question_number: 39
question_label: "39"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q197.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 88 / book p. 74)"
rubric_files: []
has_diagram: false
---

## Problem

Find an upper triangular matrix that satisfies
$$A^3=\begin{bmatrix}1&30\\0&-8\end{bmatrix}.$$

## Hint

Write $A=\begin{bmatrix}a&b\\0&c\end{bmatrix}$ and compute $A^3$.

## Solution

For $A=\begin{bmatrix}a&b\\0&c\end{bmatrix}$,
$$A^3=\begin{bmatrix}a^3&b(a^2+ac+c^2)\\0&c^3\end{bmatrix}.$$
Thus $a^3=1$, $c^3=-8$, so $a=1$, $c=-2$. Then $a^2+ac+c^2=1-2+4=3$, and $3b=30$ gives $b=10$. Hence
$$A=\begin{bmatrix}1&10\\0&-2\end{bmatrix}.$$

---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q71"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.1, Exercise Set 6.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es61"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q71.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 367 / book p. 353)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 21–22, find $\|U\|$ and $d(U, V)$ relative to the standard inner product on $M_{22}$.

$$U = \begin{bmatrix} 3 & -2 \\ 4 & 8 \end{bmatrix}, \qquad V = \begin{bmatrix} -1 & 3 \\ 1 & 1 \end{bmatrix}$$

## Hint

For the standard inner product on $M_{22}$, $\|U\| = \sqrt{\operatorname{tr}(U^T U)}$ is the square root of the sum of the squares of the entries, and $d(U, V) = \|U - V\|$.

## Solution

For $\langle U, V \rangle = \operatorname{tr}(U^T V)$,

$$\|U\| = \sqrt{3^2 + (-2)^2 + 4^2 + 8^2} = \sqrt{9 + 4 + 16 + 64} = \sqrt{93}.$$

Since $U - V = \begin{bmatrix} 4 & -5 \\ 3 & 7 \end{bmatrix}$,

$$d(U, V) = \|U - V\| = \sqrt{4^2 + (-5)^2 + 3^2 + 7^2} = \sqrt{16 + 25 + 9 + 49} = \sqrt{99} = 3\sqrt{11}.$$

---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q32"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 1.10 (Leontief Input-Output Models)"
paper_slug: "alin-anton-11e-es110"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q32.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 114)"
rubric_files: []
has_diagram: false
---
## Problem

Use matrix inversion to find the production vector $x$ that meets the demand $d$ for the consumption matrix $C$.

$$C = \begin{bmatrix}0.3 & 0.1\\ 0.3 & 0.7\end{bmatrix}, \qquad d = \begin{bmatrix}22\\ 14\end{bmatrix}$$

## Hint

Compute $(I - C)^{-1}$ and then $x = (I - C)^{-1}d$.

## Solution

$$I - C = \begin{bmatrix}0.7 & -0.1\\ -0.3 & 0.3\end{bmatrix}, \qquad \det(I - C) = 0.21 - 0.03 = 0.18 = \frac{9}{50}.$$

$$(I - C)^{-1} = \frac{50}{9}\begin{bmatrix}0.3 & 0.1\\ 0.3 & 0.7\end{bmatrix} = \begin{bmatrix}5/3 & 5/9\\ 5/3 & 35/9\end{bmatrix}.$$

$$x = (I - C)^{-1}d = \begin{bmatrix}(5/3)(22) + (5/9)(14)\\ (5/3)(22) + (35/9)(14)\end{bmatrix} = \begin{bmatrix}400/9\\ 820/9\end{bmatrix} \approx \begin{bmatrix}44.44\\ 91.11\end{bmatrix}.$$
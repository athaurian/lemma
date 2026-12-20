---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q31"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 1.10 (Leontief Input-Output Models)"
paper_slug: "alin-anton-11e-es110"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 114)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 747, Answers to Exercises)"
has_diagram: false
---
## Problem

Use matrix inversion to find the production vector $x$ that meets the demand $d$ for the consumption matrix $C$.

$$C = \begin{bmatrix}0.1 & 0.3\\ 0.5 & 0.4\end{bmatrix}, \qquad d = \begin{bmatrix}50\\ 60\end{bmatrix}$$

## Hint

Compute $(I - C)^{-1}$ and then $x = (I - C)^{-1}d$.

## Solution

$$I - C = \begin{bmatrix}0.9 & -0.3\\ -0.5 & 0.6\end{bmatrix}, \qquad \det(I - C) = 0.54 - 0.15 = 0.39 = \frac{39}{100}.$$

$$(I - C)^{-1} = \frac{100}{39}\begin{bmatrix}0.6 & 0.3\\ 0.5 & 0.9\end{bmatrix} = \begin{bmatrix}20/13 & 10/13\\ 50/39 & 30/13\end{bmatrix}.$$

$$x = (I - C)^{-1}d = \begin{bmatrix}(20/13)(50) + (10/13)(60)\\ (50/39)(50) + (30/13)(60)\end{bmatrix} = \begin{bmatrix}1600/13\\ 7900/39\end{bmatrix} \approx \begin{bmatrix}123.08\\ 202.56\end{bmatrix}.$$

## Rubric Notes

5. $x \approx \begin{bmatrix}123.08\\ 202.56\end{bmatrix}$
---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q28"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 1.10 (Leontief Input-Output Models)"
paper_slug: "alin-anton-11e-es110"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q28.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 114)"
rubric_files: []
has_diagram: false
---
## Problem

A simple economy produces food (F) and housing (H). The production of \$1.00 worth of food requires \$0.30 worth of food and \$0.10 worth of housing, and the production of \$1.00 worth of housing requires \$0.20 worth of food and \$0.60 worth of housing.

(a) Construct a consumption matrix for this economy.

(b) What dollar value of food and housing must be produced for the economy to provide consumers \$130,000 worth of food and \$130,000 worth of housing?

## Hint

Put the requirements of the food sector in the first column and those of the housing sector in the second, then solve $(I - C)x = d$ with $d = \begin{bmatrix}130000\\ 130000\end{bmatrix}$.

## Solution

(a) One dollar of food output needs \$0.30 of food and \$0.10 of housing, and one dollar of housing output needs \$0.20 of food and \$0.60 of housing. With F and H as the columns,

$$C = \begin{bmatrix}0.30 & 0.20\\ 0.10 & 0.60\end{bmatrix}.$$

(b) The consumers demand $d = \begin{bmatrix}130000\\ 130000\end{bmatrix}$, so we solve $(I - C)x = d$:

$$I - C = \begin{bmatrix}0.70 & -0.20\\ -0.10 & 0.40\end{bmatrix}, \qquad \det(I - C) = 0.28 - 0.02 = 0.26.$$

$$x = (I - C)^{-1}d = \frac{1}{0.26}\begin{bmatrix}0.40 & 0.20\\ 0.10 & 0.70\end{bmatrix}\begin{bmatrix}130000\\ 130000\end{bmatrix} = \frac{1}{0.26}\begin{bmatrix}78000\\ 104000\end{bmatrix} = \begin{bmatrix}300000\\ 400000\end{bmatrix}.$$

So \$300,000 of food and \$400,000 of housing must be produced. The column sums of $C$ are $0.40$ and $0.80$, both less than 1, so by Theorem 1.10.1 the economy is productive and this production vector is the unique solution.
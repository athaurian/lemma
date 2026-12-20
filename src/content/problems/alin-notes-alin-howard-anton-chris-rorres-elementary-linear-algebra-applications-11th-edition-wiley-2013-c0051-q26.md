---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q26"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es13"
question_number: 33
question_label: "33"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q26.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 51 / book p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that type I items cost \$1 each, type II items cost \$2 each, and type III items cost \$3 each. Also, suppose that the accompanying table describes the number of items of each type purchased during the first four months of the year.

| | Type I | Type II | Type III |
| --- | --- | --- | --- |
| Jan. | 3 | 4 | 3 |
| Feb. | 5 | 6 | 0 |
| Mar. | 2 | 9 | 4 |
| Apr. | 1 | 1 | 7 |

What information is represented by the following product?
$$\begin{bmatrix}3&4&3\\5&6&0\\2&9&4\\1&1&7\end{bmatrix}\begin{bmatrix}1\\2\\3\end{bmatrix}$$

## Hint

Each row of the product is a dot product of one month's purchases with the vector of unit prices.

## Solution

The unit prices are \$1, \$2, \$3, so the price vector is $\begin{bmatrix}1\\2\\3\end{bmatrix}$. Each row of the table lists the counts of each type bought in one month, hence the product gives the total cost in dollars for each month:
$$\begin{bmatrix}3&4&3\\5&6&0\\2&9&4\\1&1&7\end{bmatrix}\begin{bmatrix}1\\2\\3\end{bmatrix}=\begin{bmatrix}3+8+9\\5+12+0\\2+18+12\\1+2+21\end{bmatrix}=\begin{bmatrix}20\\17\\32\\24\end{bmatrix}.$$
So the monthly costs are:
- January: \$20
- February: \$17
- March: \$32
- April: \$24

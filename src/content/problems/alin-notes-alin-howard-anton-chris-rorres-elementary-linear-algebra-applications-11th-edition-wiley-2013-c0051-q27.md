---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q27"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es13"
question_number: 34
question_label: "34"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q27.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 51 / book p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

The accompanying table shows a record of May and June unit sales for a clothing store. Let $M$ denote the $4\times3$ matrix of May sales and $J$ the $4\times3$ matrix of June sales.

May Sales

| | Small | Medium | Large |
| --- | --- | --- | --- |
| Shirts | 45 | 60 | 75 |
| Jeans | 30 | 30 | 40 |
| Suits | 12 | 65 | 45 |
| Raincoats | 15 | 40 | 35 |

June Sales

| | Small | Medium | Large |
| --- | --- | --- | --- |
| Shirts | 30 | 33 | 40 |
| Jeans | 21 | 23 | 25 |
| Suits | 9 | 12 | 11 |
| Raincoats | 8 | 10 | 9 |

(a) What does the matrix $M+J$ represent?
(b) What does the matrix $M-J$ represent?
(c) Find a column vector $\mathbf{x}$ for which $M\mathbf{x}$ provides a list of the number of shirts, jeans, suits, and raincoats sold in May.
(d) Find a row vector $\mathbf{y}$ for which $\mathbf{y}M$ provides a list of the number of small, medium, and large items sold in May.
(e) Using the matrices $\mathbf{x}$ and $\mathbf{y}$ that you found in parts (c) and (d), what does $\mathbf{y}M\mathbf{x}$ represent?

## Hint

Right multiplication by a vector combines columns, left multiplication combines rows.

## Solution

(a) $M+J$ lists the total number of each item in each size sold over May and June combined.
(b) $M-J$ lists the change in sales from June to May for each item and size, that is, May sales minus June sales.
(c) $\mathbf{x}=\begin{bmatrix}1\\1\\1\end{bmatrix}$, since each row sum of $M$ is the total sold for that item.
(d) $\mathbf{y}=\begin{bmatrix}1&1&1&1\end{bmatrix}$, since each column sum of $M$ is the total sold in that size.
(e) $\mathbf{y}M\mathbf{x}$ is the sum of all entries of $M$, the total number of items sold in May: $\mathbf{y}M\mathbf{x}=45+60+75+30+30+40+12+65+45+15+40+35=492$.

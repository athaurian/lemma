---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q51"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.7, Exercise Set 10.7"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es107"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q51.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 600 / book p. 586)"
rubric_files: []
has_diagram: false
---

## Problem

2. Using Theorem 10.7.3 and its corollaries, show that each of the following consumption matrices is productive.

(a) $\begin{bmatrix} .8 & .1 \\ .3 & .6 \end{bmatrix}$

(b) $\begin{bmatrix} .70 & .30 & .25 \\ .20 & .40 & .25 \\ .05 & .15 & .25 \end{bmatrix}$

(c) $\begin{bmatrix} .7 & .3 & .2 \\ .1 & .4 & .3 \\ .2 & .4 & .1 \end{bmatrix}$

## Hint

Corollary 10.7.4 applies when all row sums are less than 1, and Corollary 10.7.5 when all column sums are less than 1. If neither holds, use Theorem 10.7.3 directly by exhibiting $x \ge 0$ with $x > Cx$.

## Solution

(a) Both row sums are $.9 < 1$, so by Corollary 10.7.4 the matrix is productive. Indeed $(I - C)^{-1} = \begin{bmatrix} 8 & 2 \\ 6 & 4 \end{bmatrix} \ge 0$.

(b) The column sums are $.95$, $.85$, and $.75$, all less than 1, so by Corollary 10.7.5 the matrix is productive. Indeed
$$(I - C)^{-1} = \begin{bmatrix} 55/8 & 35/8 & 15/4 \\ 65/24 & 85/24 & 25/12 \\ 1 & 1 & 2 \end{bmatrix} \ge 0.$$

(c) Here the column sums are $1.0$, $1.1$, and $.6$, so neither corollary applies directly. But taking $x = (20, 10, 10)^T \ge 0$,
$$Cx = \begin{bmatrix} 19 \\ 9 \\ 9 \end{bmatrix} < x,$$
so by Theorem 10.7.3 the matrix is productive. Indeed
$$(I - C)^{-1} = \begin{bmatrix} 60/7 & 50/7 & 30/7 \\ 150/49 & 230/49 & 110/49 \\ 160/49 & 180/49 & 150/49 \end{bmatrix} \ge 0.$$

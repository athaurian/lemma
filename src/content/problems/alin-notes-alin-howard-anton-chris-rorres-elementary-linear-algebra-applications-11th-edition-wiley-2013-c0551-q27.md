---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q27"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.4, Exercise Set 10.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es104"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q27.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 574 / book p. 560)"
rubric_files: []
has_diagram: false
---

## Problem

A country is divided into three demographic regions. It is found that each year 5% of the residents of region 1 move to region 2, and 5% move to region 3. Of the residents of region 2, 15% move to region 1 and 10% move to region 3. And of the residents of region 3, 10% move to region 1 and 5% move to region 2. What percentage of the population resides in each of the three regions after a long period of time?

## Hint

The columns of the transition matrix describe where the residents of each region go, and the diagonal entries are the fractions that stay. Then find the steady-state vector.

## Solution

The transition matrix is
$$P = \begin{bmatrix} .90 & .15 & .10 \\ .05 & .75 & .05 \\ .05 & .10 & .85 \end{bmatrix},$$
where column $j$ lists the fractions of region $j$'s residents that end up in regions 1, 2, 3 (the diagonal entries are $1$ minus the fractions that leave). Solving $(I - P)q = 0$ with $q_1 + q_2 + q_3 = 1$ gives
$$q = \begin{bmatrix} 13/24 \\ 1/6 \\ 7/24 \end{bmatrix} \approx \begin{bmatrix} .542 \\ .167 \\ .292 \end{bmatrix}.$$
So after a long time about $54.2\%$ of the population lives in region 1, $16.7\%$ in region 2, and $29.2\%$ in region 3.

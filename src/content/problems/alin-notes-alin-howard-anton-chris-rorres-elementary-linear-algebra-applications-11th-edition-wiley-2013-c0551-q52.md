---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q52"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.7, Exercise Set 10.7"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es107"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q52.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 600 / book p. 586)"
rubric_files: []
has_diagram: false
---

## Problem

3. Using Theorem 10.7.2, show that there is only one linearly independent price vector for the closed economic system with exchange matrix
$$E = \begin{bmatrix} 0 & .2 & .5 \\ 1 & .2 & .5 \\ 0 & .6 & 0 \end{bmatrix}.$$

## Hint

Theorem 10.7.2 applies when some power of $E$ has all positive entries. Compute $E^2$.

## Solution

Squaring,
$$E^2 = \begin{bmatrix} .2 & .34 & .1 \\ .2 & .54 & .6 \\ .6 & .12 & .3 \end{bmatrix},$$
whose entries are all positive. So the hypothesis of Theorem 10.7.2 holds (with $m = 2$), and therefore $(I - E)p = 0$ has exactly one linearly independent solution, which can be chosen with all entries positive. The price vector is
$$p = s\begin{bmatrix} 5 \\ 10 \\ 6 \end{bmatrix}, \qquad s > 0.$$

---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q200"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es17"
question_number: 42
question_label: "42"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q200.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 88 / book p. 74)"
rubric_files: []
has_diagram: false
---

## Problem

Find all values of $a$, $b$, $c$, and $d$ for which $A$ is skew-symmetric.
$$A=\begin{bmatrix}0&2a-3b+c&3a-5b+5c\\-2&0&5a-8b+6c\\-3&-5&d\end{bmatrix}$$

## Hint

Use $a_{ij}=-a_{ji}$ for the entries above the diagonal, and $a_{ii}=0$.

## Solution

Skew-symmetry requires $d=0$ and
$$2a-3b+c=2,\quad 3a-5b+5c=3,\quad 5a-8b+6c=5.$$
The third equation is the sum of the first two, so there are infinitely many solutions:
$$a=1+10c,\quad b=7c,\quad d=0,$$
with $c$ arbitrary. (For example $c=0$ gives $a=1$, $b=0$.)

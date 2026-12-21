---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q42"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 4 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-supp4"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q42.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 304 / book p. 290)"
rubric_files: []
has_diagram: false
---

## Problem

(a) Find a basis for the vector space of all $3 \times 3$ symmetric matrices.

(b) Find a basis for the vector space of all $3 \times 3$ skew-symmetric matrices.

## Hint

Count the independent entries of each type of matrix: a symmetric matrix is determined by its entries on and above the diagonal, and a skew-symmetric matrix by its entries above the diagonal.

## Solution

Let $E_{ij}$ denote the $3 \times 3$ matrix with a $1$ in row $i$, column $j$, and $0$ elsewhere.

(a) A symmetric matrix satisfies $a_{ji} = a_{ij}$, so it is determined by the six entries $a_{11}, a_{22}, a_{33}, a_{12}, a_{13}, a_{23}$, and

$$A = a_{11}E_{11} + a_{22}E_{22} + a_{33}E_{33} + a_{12}(E_{12} + E_{21}) + a_{13}(E_{13} + E_{31}) + a_{23}(E_{23} + E_{32}).$$

So the six matrices

$$E_{11}, \quad E_{22}, \quad E_{33}, \quad E_{12} + E_{21}, \quad E_{13} + E_{31}, \quad E_{23} + E_{32}$$

span the space. They are linearly independent: in a combination equal to the zero matrix, the diagonal entries force the coefficients of $E_{11}, E_{22}, E_{33}$ to vanish, and the entries $(1,2)$, $(1,3)$, $(2,3)$ force the remaining three coefficients to vanish. Hence they form a basis, and the space has dimension $6$.

(b) A skew-symmetric matrix satisfies $a_{ji} = -a_{ij}$, so its diagonal entries are zero and it is determined by $a_{12}, a_{13}, a_{23}$:

$$A = a_{12}(E_{12} - E_{21}) + a_{13}(E_{13} - E_{31}) + a_{23}(E_{23} - E_{32}).$$

The three matrices

$$E_{12} - E_{21}, \quad E_{13} - E_{31}, \quad E_{23} - E_{32}$$

therefore span the space, and they are linearly independent by the same entry argument. They form a basis, and the space has dimension $3$.

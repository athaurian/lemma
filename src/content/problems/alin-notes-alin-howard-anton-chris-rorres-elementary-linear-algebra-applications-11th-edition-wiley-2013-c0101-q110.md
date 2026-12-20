---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q110"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-11e-es21"
question_number: 38
question_label: "38"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 126)"
rubric_files: []
has_diagram: false
---

## Problem

What is the maximum number of zeros that a $3 \times 3$ matrix can have without having a zero determinant? Explain.

## Hint

Every term in the cofactor expansion uses one entry from each row and each column.

## Solution

The maximum is $6$.

Expanding a $3 \times 3$ determinant gives a sum of six terms, each a signed product $a_{1\sigma(1)}a_{2\sigma(2)}a_{3\sigma(3)}$ for a permutation $\sigma$. A nonzero determinant needs at least one nonzero term, and such a term uses one nonzero entry from every row and every column. Hence each of the three rows and each of the three columns must contain a nonzero entry, which forces at least $3$ nonzero entries, so at most $9 - 3 = 6$ entries can be zero.

This bound is attained: the identity matrix $I_3$ has exactly three nonzero entries, six zeros, and $\det(I_3) = 1$.

If a $3 \times 3$ matrix had $7$ or more zeros, it would have at most $2$ nonzero entries. Two entries cannot meet all three rows, so some row would be entirely zero and the determinant would be $0$.

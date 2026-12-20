---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q236"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch2sup"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 143)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 749, Answers to Exercises)"
has_diagram: false
---

## Problem

In Exercises 13-15, find the given determinant by any method.

$$\begin{vmatrix} 0 & 0 & 0 & 0 & -3 \\ 0 & 0 & 0 & -4 & 0 \\ 0 & 0 & -1 & 0 & 0 \\ 0 & 2 & 0 & 0 & 0 \\ 5 & 0 & 0 & 0 & 0 \end{vmatrix}$$

## Hint

Every row and column has a single nonzero entry, so only one product in the permutation expansion survives.

## Solution

In the permutation expansion of a $5 \times 5$ determinant, every term is a product of five entries, one from each row and column. Since every row has exactly one nonzero entry, the only nonzero term comes from the anti-diagonal permutation

$$(1,5), (2,4), (3,3), (4,2), (5,1),$$

which has $\binom{5}{2} = 10$ inversions, an even number, so its sign is $+1$. Hence

$$\det = (-3)(-4)(-1)(2)(5) = -120.$$

Alternatively, expanding successively along the rows with single nonzero entries gives the same product with the same sign.

## Rubric Notes

Official answer key: $-120$.


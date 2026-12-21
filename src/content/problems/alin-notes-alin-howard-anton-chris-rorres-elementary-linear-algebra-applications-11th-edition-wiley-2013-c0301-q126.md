---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q126"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.2, Exercise Set 5.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es52"
question_number: 37
question_label: "37"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 326 / book p. 312)"
rubric_files: []
has_diagram: false
---

## Problem

Working with Proofs

37. Prove that if $A$ is diagonalizable, then so is $A^k$ for every positive integer $k$.

## Hint

Write $A=PDP^{-1}$ with $D$ diagonal and compute $A^k$.

## Solution

Since $A$ is diagonalizable, $A=PDP^{-1}$ for some invertible $P$ and some diagonal $D$. For every positive integer $k$,
$$A^k=(PDP^{-1})^k=PD^kP^{-1},$$
because consecutive factors $P^{-1}P$ cancel. The power $D^k$ of a diagonal matrix is diagonal, so $A^k$ is similar to a diagonal matrix. Hence $A^k$ is diagonalizable.

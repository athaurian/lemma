---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q30"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 5 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-ch5supp"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 357 / book p. 343)"
rubric_files: []
has_diagram: false
---

## Problem

Given that $A$ and $B$ are similar matrices, in each part determine whether the given matrices are also similar.

(a) $A^T$ and $B^T$

(b) $A^k$ and $B^k$ ($k$ a positive integer)

(c) $A^{-1}$ and $B^{-1}$ (if $A$ is invertible)

## Hint

Write $B = P^{-1}AP$ and manipulate the expression into the same similarity form for the new pair.

## Solution

Since $A$ and $B$ are similar, there is an invertible $P$ with $B = P^{-1}AP$.

(a) Yes. Transposing,
$$B^T = (P^{-1}AP)^T = P^T A^T (P^{-1})^T = Q A^T Q^{-1}, \quad Q = P^T,$$
and $Q$ is invertible. So $B^T$ is similar to $A^T$.

(b) Yes. By induction $B^k = (P^{-1}AP)^k = P^{-1}A^kP$ for every positive integer $k$, so $A^k$ and $B^k$ are similar.

(c) Yes. If $A$ is invertible then so is $B$, and
$$B^{-1} = (P^{-1}AP)^{-1} = P^{-1}A^{-1}P,$$
so $A^{-1}$ and $B^{-1}$ are similar.

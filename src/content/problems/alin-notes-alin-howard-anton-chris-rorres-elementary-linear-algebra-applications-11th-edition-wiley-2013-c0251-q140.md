---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q140"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.10 (Properties of Matrix Transformations)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 140
question_label: "4.10 Exercise 34"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 293 / book p. 279)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove the implication (c) $\Rightarrow$ (d) in Theorem 4.10.1.

Theorem 4.10.1: if $A$ is an $n \times n$ matrix, then (c) the reduced row echelon form of $A$ is $I_n$, and (d) $A$ is expressible as a product of elementary matrices, among other equivalent statements.

## Hint

Row reduction is a sequence of elementary row operations, each given by left multiplication by an elementary matrix.

## Solution

Suppose the reduced row echelon form of $A$ is $I_n$. Reducing $A$ to $I_n$ is a sequence of elementary row operations, so there are elementary matrices $E_1, \ldots, E_k$ with

$$E_k \cdots E_1 A = I_n.$$

Elementary matrices are invertible and their inverses are again elementary matrices, so

$$A = E_1^{-1} \cdots E_k^{-1},$$

a product of elementary matrices. $\blacksquare$

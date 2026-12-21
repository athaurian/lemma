---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q141"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.10 (Properties of Matrix Transformations)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 141
question_label: "4.10 Exercise 35"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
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

Prove the implication (d) $\Rightarrow$ (a) in Theorem 4.10.1.

Theorem 4.10.1: if $A$ is an $n \times n$ matrix, then (d) $A$ is expressible as a product of elementary matrices, and (a) $A$ is invertible.

## Hint

A product of invertible matrices is invertible.

## Solution

If $A = E_1E_2\cdots E_k$ with each $E_i$ elementary, then each $E_i$ is invertible. A product of invertible matrices is invertible, with inverse

$$A^{-1} = E_k^{-1}\cdots E_1^{-1}.$$

Hence $A$ is invertible. $\blacksquare$

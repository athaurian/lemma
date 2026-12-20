---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q127"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es15"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 74 / book p. 60)"
rubric_files: []
has_diagram: false
---

## Problem

Prove that if $A$ and $B$ are $m\times n$ matrices, then $A$ and $B$ are row equivalent if and only if $A$ and $B$ have the same reduced row echelon form.

## Hint

Use the uniqueness of the reduced row echelon form and the reversibility of elementary row operations.

## Solution

($\Rightarrow$) Suppose $A$ and $B$ are row equivalent. Reducing both by elementary row operations, $A$ and $B$ can be carried to their reduced row echelon forms $R_A$ and $R_B$. Since row equivalence is transitive and symmetric, $R_A$ and $R_B$ are row equivalent. Two matrices in reduced row echelon form that are row equivalent are equal (the reduced row echelon form of a matrix is unique), so $R_A=R_B$.

($\Leftarrow$) If $A$ and $B$ have the same reduced row echelon form $R$, then $A$ reduces to $R$ by row operations and $R$ reduces to $B$ by reversing the operations that take $B$ to $R$ (each elementary row operation has an inverse of the same type). Hence $A$ is row equivalent to $B$.

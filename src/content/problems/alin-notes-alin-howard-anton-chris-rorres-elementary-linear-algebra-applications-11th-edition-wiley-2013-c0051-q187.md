---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q187"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es17"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 87 / book p. 73)"
rubric_files: []
has_diagram: false
---

## Problem

If $A$ is an invertible upper triangular or lower triangular matrix, what can you say about the diagonal entries of $A^{-1}$?

## Hint

Look at the formula for the $2\times2$ inverse or at $A A^{-1}=I$.

## Solution

The diagonal entries of $A^{-1}$ are the reciprocals of the diagonal entries of $A$. Indeed, if $A$ is upper triangular and $A^{-1}=C$, then the $i$th diagonal entry of $AC$ is $a_{ii}c_{ii}$, and this equals the $i$th diagonal entry of $I$, namely $1$. Hence $c_{ii}=1/a_{ii}$ (which also shows that the diagonal entries of $A$ must be nonzero). The same argument works for lower triangular matrices.

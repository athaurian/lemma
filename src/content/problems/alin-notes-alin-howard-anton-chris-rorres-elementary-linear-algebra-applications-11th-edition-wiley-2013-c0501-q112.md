---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q112"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es94"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 535 / book p. 521)"
rubric_files: []
has_diagram: false
---

## Problem

Prove that if $A = U\Sigma V^T$ is a singular value decomposition of $A$, then $U$ orthogonally diagonalizes $AA^T$.

## Hint

Multiply $AA^T$ using $V^TV = I$ and note that $\Sigma\Sigma^T$ is diagonal.

## Solution

If $A = U\Sigma V^T$, then $A^T = V\Sigma^T U^T$, so
$$AA^T = (U\Sigma V^T)(V\Sigma^T U^T) = U\Sigma (V^TV)\Sigma^T U^T = U(\Sigma\Sigma^T)U^T.$$
The matrix $\Sigma\Sigma^T$ is diagonal (its diagonal entries are the squares of the singular values, followed by zeros), and $U$ is orthogonal. Hence
$$AA^T = U D U^T$$
with $D = \Sigma\Sigma^T$ diagonal and $U^{-1} = U^T$, which means $U$ orthogonally diagonalizes $AA^T$.

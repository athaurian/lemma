---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex64"
question_number: 32
question_label: "32"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 401 / book p. 387)"
rubric_files: []
has_diagram: false
---

## Problem

32. Prove the implication (b) $\Rightarrow$ (a) of Theorem 6.4.3.

Theorem 6.4.3: If $A$ is an $m \times n$ matrix, then the following are equivalent.
(a) The column vectors of $A$ are linearly independent.
(b) $A^TA$ is invertible.

## Hint

Assume $A^TA$ is invertible and show that the only solution of $A\mathbf{x} = \mathbf{0}$ is $\mathbf{x} = \mathbf{0}$.

## Solution

Assume (b): $A^TA$ is invertible. Let $\mathbf{x}$ satisfy $A\mathbf{x} = \mathbf{0}$. Multiplying by $A^T$ gives
$$A^TA\mathbf{x} = A^T\mathbf{0} = \mathbf{0}.$$
Applying $(A^TA)^{-1}$ to both sides yields $\mathbf{x} = \mathbf{0}$. Hence the null space of $A$ is $\{\mathbf{0}\}$, which means the column vectors of $A$ are linearly independent. This proves (a).

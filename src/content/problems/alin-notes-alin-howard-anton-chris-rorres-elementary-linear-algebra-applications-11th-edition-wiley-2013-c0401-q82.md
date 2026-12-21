---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q82"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex71"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 422 / book p. 408)"
rubric_files: []
has_diagram: false
---

## Problem

25. Prove that if $\mathbf{x}$ is an $n \times 1$ matrix, then the matrix
$$A = I_n - \frac{2}{\mathbf{x}^T\mathbf{x}}\mathbf{x}\mathbf{x}^T$$
is both orthogonal and symmetric.

## Hint

Use $(\mathbf{x}\mathbf{x}^T)^T = \mathbf{x}\mathbf{x}^T$ and $\mathbf{x}^T\mathbf{x}(\mathbf{x}\mathbf{x}^T) = (\mathbf{x}\mathbf{x}^T)^2$.

## Solution

Let $t = \mathbf{x}^T\mathbf{x} > 0$ and $B = \mathbf{x}\mathbf{x}^T$, so $A = I - \frac{2}{t}B$ and $B^2 = \mathbf{x}(\mathbf{x}^T\mathbf{x})\mathbf{x}^T = tB$.

Symmetric: $B^T = (\mathbf{x}\mathbf{x}^T)^T = \mathbf{x}\mathbf{x}^T = B$, hence $A^T = A$.

Orthogonal:
$$A^TA = A^2 = I - \frac{4}{t}B + \frac{4}{t^2}B^2 = I - \frac{4}{t}B + \frac{4}{t}B = I.$$
So $A$ is orthogonal (and $A^{-1} = A$).

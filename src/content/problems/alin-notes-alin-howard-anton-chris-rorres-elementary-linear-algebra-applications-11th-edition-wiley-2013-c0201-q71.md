---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q71"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-11e-es42"
question_number: 71
question_label: "T2"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q71.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 202)"
rubric_files: []
has_diagram: false
---

## Problem

Use the idea in Exercise T1 and matrix multiplication to determine whether the polynomial
$$\mathbf{p} = 1 + x + x^2 + x^3$$
is in the span of
$$\mathbf{p}_1 = 8 - 2x + x^2 - 4x^3, \quad \mathbf{p}_2 = -3 + 9x + 11x^2 + 6x^3, \quad \mathbf{p}_3 = 13 - x + 2x^2 + 4x^3.$$

## Hint

Use coefficient vectors in the basis $1, x, x^2, x^3$ and test consistency of the resulting $4 \times 3$ system.

## Solution

In coefficient form,
$$\mathbf{p}_1 = (8, -2, 1, -4), \quad \mathbf{p}_2 = (-3, 9, 11, 6), \quad \mathbf{p}_3 = (13, -1, 2, 4), \quad \mathbf{p} = (1, 1, 1, 1).$$
The matrix with the $\mathbf{p}_i$ as columns has rank 3, but the augmented matrix with $\mathbf{p}$ has rank 4, since the first three columns span only a 3-dimensional subspace of $\mathbb{R}^4$. The system is inconsistent, so $\mathbf{p}$ is not in the span.

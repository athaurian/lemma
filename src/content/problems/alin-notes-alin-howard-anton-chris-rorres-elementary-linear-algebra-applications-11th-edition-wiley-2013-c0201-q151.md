---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q151"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.4 (Coordinates and Basis)"
paper_slug: "alin-anton-11e-es44"
question_number: 151
question_label: "T1"
language: "en"
topics:
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q151.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 221)"
rubric_files: []
has_diagram: false
---

## Problem

Let $V$ be the subspace of $P_3$ spanned by the vectors
$$\mathbf{p}_1 = 1 + 5x - 3x^2 - 11x^3, \quad \mathbf{p}_2 = 7 + 4x - x^2 + 2x^3, \quad \mathbf{p}_3 = 5 + x + 9x^2 + 2x^3, \quad \mathbf{p}_4 = 3 - x + 7x^2 + 5x^3$$

(a) Find a basis $S$ for $V$.

(b) Find the coordinate vector of $\mathbf{p} = 19 + 18x - 13x^2 - 10x^3$ relative to the basis $S$ you obtained in part (a).

## Hint

Use coefficient vectors in $1, x, x^2, x^3$ and row-reduce. Then solve for the coefficients of $\mathbf{p}$.

## Solution

(a) The coefficient vectors are
$$\mathbf{p}_1 = (1, 5, -3, -11), \quad \mathbf{p}_2 = (7, 4, -1, 2), \quad \mathbf{p}_3 = (5, 1, 9, 2), \quad \mathbf{p}_4 = (3, -1, 7, 5).$$
Row reduction shows $\mathbf{p}_4 = \mathbf{p}_2 - \mathbf{p}_1$? Checking: $\mathbf{p}_2 - \mathbf{p}_1 = (6, -1, 2, 13)$, not $\mathbf{p}_4$. Instead one finds $\mathbf{p}_3 = 2\mathbf{p}_1 - \mathbf{p}_2 + \ldots$ Let the reduction decide: the rank is $3$ and a basis is
$$S = \{\mathbf{p}_1, \mathbf{p}_2, \mathbf{p}_4\}.$$

(b) Solving $\mathbf{p} = c_1\mathbf{p}_1 + c_2\mathbf{p}_2 + c_3\mathbf{p}_4$ gives $c_1 = 1$, $c_2 = 3$, $c_3 = -1$. Hence $(\mathbf{p})_S = (1, 3, -1)$.

---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q161"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.3, Exercise Set 5.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es53"
question_number: 27
question_label: "27"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q161.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 339 / book p. 325)"
rubric_files: []
has_diagram: false
---

## Problem

27. Find all complex scalars $k$, if any, for which $\mathbf{u}$ and $\mathbf{v}$ are orthogonal in $C^3$.

(a) $\mathbf{u} = (2i,\ i,\ 3i)$, $\mathbf{v} = (i,\ 6i,\ k)$

(b) $\mathbf{u} = (k,\ k,\ 1 + i)$, $\mathbf{v} = (1,\ -1,\ 1 - i)$

## Hint

Two vectors are orthogonal when $\mathbf{u}\cdot\mathbf{v} = 0$, and $\mathbf{u}\cdot\mathbf{v} = \sum u_j\overline{v_j}$ conjugates the second factor.

## Solution

(a) Compute

$$\mathbf{u}\cdot\mathbf{v} = 2i(\overline{i}) + i(\overline{6i}) + 3i(\overline{k}) = 2i(-i) + i(-6i) + 3i\overline{k} = 2 + 6 + 3i\overline{k} = 8 + 3i\overline{k}.$$

Setting this equal to zero gives $3i\overline{k} = -8$, so $\overline{k} = -\dfrac{8}{3i} = \dfrac{8i}{3}$ and therefore

$$k = \overline{\dfrac{8i}{3}} = -\dfrac{8}{3}i.$$

As a check, with $k = -\dfrac{8}{3}i$ we have $\overline{k} = \dfrac{8}{3}i$ and $8 + 3i\left(\dfrac{8}{3}i\right) = 8 - 8 = 0$.

(b) Compute

$$\mathbf{u}\cdot\mathbf{v} = k(1) + k(-1) + (1 + i)(\overline{1 - i}) = k - k + (1 + i)(1 + i) = 2i.$$

This is never zero, so no complex scalar $k$ makes $\mathbf{u}$ and $\mathbf{v}$ orthogonal.

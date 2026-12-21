---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q179"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es35"
question_number: 34
question_label: "34"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q179.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 195 / book p. 181)"
rubric_files: []
has_diagram: false
---

## Problem

34. Prove the following identities.

(a) $(\mathbf{u} + k\mathbf{v})\times\mathbf{v} = \mathbf{u}\times\mathbf{v}$

(b) $\mathbf{u}\cdot(\mathbf{v}\times\mathbf{z}) = -(\mathbf{u}\times\mathbf{z})\cdot\mathbf{v}$

## Hint

For (a) expand and use $\mathbf{v}\times\mathbf{v} = \mathbf{0}$; for (b) compare both sides with the determinant $\det(\mathbf{u}, \mathbf{v}, \mathbf{z})$.

## Solution

(a) $(\mathbf{u} + k\mathbf{v})\times\mathbf{v} = \mathbf{u}\times\mathbf{v} + k(\mathbf{v}\times\mathbf{v}) = \mathbf{u}\times\mathbf{v} + \mathbf{0} = \mathbf{u}\times\mathbf{v}$.

(b) Both sides equal $-\det(\mathbf{u}, \mathbf{v}, \mathbf{z})$: indeed $\mathbf{u}\cdot(\mathbf{v}\times\mathbf{z}) = \det(\mathbf{u}, \mathbf{v}, \mathbf{z})$, while $(\mathbf{u}\times\mathbf{z})\cdot\mathbf{v} = \det(\mathbf{u}, \mathbf{z}, \mathbf{v}) = -\det(\mathbf{u}, \mathbf{v}, \mathbf{z})$, since swapping two rows changes the sign of the determinant. Hence $-(\mathbf{u}\times\mathbf{z})\cdot\mathbf{v} = \det(\mathbf{u}, \mathbf{v}, \mathbf{z}) = \mathbf{u}\cdot(\mathbf{v}\times\mathbf{z})$.

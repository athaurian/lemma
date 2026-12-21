---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q82"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.3 (Linear Independence)"
paper_slug: "alin-anton-11e-es43"
question_number: 82
question_label: "10"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 211)"
rubric_files: []
has_diagram: false
---

## Problem

(a) Show that the vectors $\mathbf{v}_1 = (1, 2, 3, 4)$, $\mathbf{v}_2 = (0, 1, 0, -1)$, and $\mathbf{v}_3 = (1, 3, 3, 3)$ form a linearly dependent set in $\mathbb{R}^4$.

(b) Express each vector in part (a) as a linear combination of the other two.

## Hint

Notice that the first components suggest $\mathbf{v}_1 + \mathbf{v}_2$.

## Solution

(a) $\mathbf{v}_1 + \mathbf{v}_2 = (1, 3, 3, 3) = \mathbf{v}_3$, so $\mathbf{v}_1 + \mathbf{v}_2 - \mathbf{v}_3 = \mathbf{0}$ is a nontrivial dependence relation.

(b) $\mathbf{v}_3 = \mathbf{v}_1 + \mathbf{v}_2$, $\mathbf{v}_1 = \mathbf{v}_3 - \mathbf{v}_2$, and $\mathbf{v}_2 = \mathbf{v}_3 - \mathbf{v}_1$.

---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.1 (Vectors in 2-Space, 3-Space, and n-Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es31"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 154 / book p. 140)"
rubric_files: []
has_diagram: false
---

## Problem

7. Find an initial point $P$ of a nonzero vector $\mathbf{u} = \overrightarrow{PQ}$ with terminal point $Q(3, 0, -5)$ and such that

(a) $\mathbf{u}$ has the same direction as $\mathbf{v} = (4, -2, -1)$.

(b) $\mathbf{u}$ is oppositely directed to $\mathbf{v} = (4, -2, -1)$.

## Hint

Same direction means $\mathbf{u}$ is a positive scalar multiple of $\mathbf{v}$; opposite direction means a negative multiple. Then $P = Q - \mathbf{u}$.

## Solution

(a) Take $\mathbf{u} = \mathbf{v} = (4, -2, -1)$. Then $P = Q - \mathbf{u} = (3, 0, -5) - (4, -2, -1) = (-1, 2, -4)$.

(b) Take $\mathbf{u} = -\mathbf{v} = (-4, 2, 1)$. Then $P = Q - \mathbf{u} = (3, 0, -5) - (-4, 2, 1) = (7, -2, -6)$.

Any other positive (respectively negative) multiple of $\mathbf{v}$ also works.

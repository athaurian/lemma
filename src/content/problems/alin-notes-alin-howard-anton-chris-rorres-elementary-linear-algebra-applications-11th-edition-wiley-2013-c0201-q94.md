---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q94"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.3 (Linear Independence)"
paper_slug: "alin-anton-11e-es43"
question_number: 94
question_label: "22"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 212)"
rubric_files: []
has_diagram: false
---

## Problem

Show that for any vectors $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{w}$ in a vector space $V$, the vectors $\mathbf{u} - \mathbf{v}$, $\mathbf{v} - \mathbf{w}$, and $\mathbf{w} - \mathbf{u}$ form a linearly dependent set.

## Hint

Add the three vectors.

## Solution

The three vectors sum to zero:
$$(\mathbf{u} - \mathbf{v}) + (\mathbf{v} - \mathbf{w}) + (\mathbf{w} - \mathbf{u}) = \mathbf{0}.$$
This is a linear combination with coefficients $1, 1, 1$, not all zero, so the set is linearly dependent.

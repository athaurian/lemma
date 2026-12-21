---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q18"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.1 (Real Vector Spaces)"
paper_slug: "alin-anton-11e-es41"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 190)"
rubric_files: []
has_diagram: false
---

## Problem

Show that the set of all points in $\mathbb{R}^3$ lying in a plane is a vector space with respect to the standard operations of vector addition and scalar multiplication if and only if the plane passes through the origin.

## Hint

A subspace must contain the zero vector. Conversely, a plane through the origin is the set of all linear combinations of two noncollinear direction vectors.

## Solution

Let $P$ be a plane in $\mathbb{R}^3$.

If $P$ passes through the origin, then $P = \{s\mathbf{u} + t\mathbf{v} : s, t \in \mathbb{R}\}$ for two fixed noncollinear vectors $\mathbf{u}, \mathbf{v}$. The sum
$$(s\mathbf{u} + t\mathbf{v}) + (s'\mathbf{u} + t'\mathbf{v}) = (s + s')\mathbf{u} + (t + t')\mathbf{v}$$
and the scalar multiple $k(s\mathbf{u} + t\mathbf{v}) = (ks)\mathbf{u} + (kt)\mathbf{v}$ both lie in $P$, so $P$ is a subspace of $\mathbb{R}^3$, hence a vector space.

Conversely, if $P$ is a vector space under the standard operations, then it contains a zero vector, which must be the zero vector $(\mathbf{0})$ of $\mathbb{R}^3$. Hence the origin lies in $P$, that is, the plane passes through the origin.

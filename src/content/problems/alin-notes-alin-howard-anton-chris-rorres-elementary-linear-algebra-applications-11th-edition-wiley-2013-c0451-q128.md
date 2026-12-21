---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q128"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex82"
question_number: 27
question_label: "27"
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 479 / book p. 465)"
rubric_files: []
has_diagram: false
---

## Problem

Let $T : \mathbb{R}^3 \to \mathbb{R}^3$ be the orthogonal projection of $\mathbb{R}^3$ onto the $xy$-plane. Show that $T \circ T = T$.

## Hint

The projection is $T(x, y, z) = (x, y, 0)$. Apply it twice: a vector already in the $xy$-plane is left fixed.

## Solution

The orthogonal projection onto the $xy$-plane is $T(x, y, z) = (x, y, 0)$. For any vector,
$$(T \circ T)(x, y, z) = T(x, y, 0) = (x, y, 0) = T(x, y, z).$$
Equivalently, $T(v)$ already lies in the $xy$-plane, and $T$ fixes every vector of that plane, so $T(T(v)) = T(v)$ for all $v$. Hence $T \circ T = T$.

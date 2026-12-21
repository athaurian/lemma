---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q110"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex82"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "linear-transformations"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 478 / book p. 464)"
rubric_files: []
has_diagram: false
---

## Problem

Let $a$ be a fixed vector in $\mathbb{R}^3$. Does the formula $T(v) = a \times v$ define a one-to-one linear operator on $\mathbb{R}^3$? Explain your reasoning.

## Hint

Recall that $a \times v$ is orthogonal to $a$ and that $u \times u = 0$ for every vector $u$. Check the kernel.

## Solution

No. The map $T(v) = a \times v$ is linear, but it is never one-to-one on $\mathbb{R}^3$. If $a \ne 0$, then $a \times a = 0$, so the nonzero vector $a$ lies in $\ker(T)$. If $a = 0$, then $T$ is the zero map and every vector lies in its kernel. In both cases $\ker(T) \ne \{0\}$, so $T$ is not one-to-one. Geometrically, $a \times v$ always lies in the plane perpendicular to $a$, so $T$ cannot separate vectors that differ by a multiple of $a$.

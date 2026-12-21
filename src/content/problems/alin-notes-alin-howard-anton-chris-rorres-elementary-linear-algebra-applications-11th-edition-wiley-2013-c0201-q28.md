---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q28"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.1 (Real Vector Spaces)"
paper_slug: "alin-anton-11e-es41"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 191)"
rubric_files: []
has_diagram: false
---

## Problem

Prove: If $\mathbf{u}$ is a vector in a vector space $V$ and $k$ a scalar such that $k\mathbf{u} = \mathbf{0}$, then either $k = 0$ or $\mathbf{u} = \mathbf{0}$. [Suggestion: Show that if $k\mathbf{u} = \mathbf{0}$ and $k \neq 0$, then $\mathbf{u} = \mathbf{0}$. The result then follows as a logical consequence of this.]

## Hint

If $k \neq 0$, multiply both sides of $k\mathbf{u} = \mathbf{0}$ by $1/k$ and use Axiom 9.

## Solution

Suppose $k\mathbf{u} = \mathbf{0}$ and $k \neq 0$. Then $1/k$ is a scalar, and
$$\mathbf{u} = 1\mathbf{u} = \left(\frac{1}{k}k\right)\mathbf{u} = \frac{1}{k}(k\mathbf{u}) = \frac{1}{k}\mathbf{0} = \mathbf{0},$$
where the last equality is Axiom 8 with $k\mathbf{0} = \mathbf{0}$ (Theorem 4.1.1b). Hence if $k\mathbf{u} = \mathbf{0}$, either $k = 0$ or (when $k \neq 0$) $\mathbf{u} = \mathbf{0}$.

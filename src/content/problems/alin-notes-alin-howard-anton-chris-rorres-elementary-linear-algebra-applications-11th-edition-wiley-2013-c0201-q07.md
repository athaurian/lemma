---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.1 (Real Vector Spaces)"
paper_slug: "alin-anton-11e-es41"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 190)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. A23, Answers to Exercises)"
has_diagram: false
---

## Problem

The set of all triples of real numbers with the standard vector addition but with scalar multiplication defined by
$$k(x, y, z) = (k^2x, k^2y, k^2z).$$

## Hint

Compare $(k + m)\mathbf{u}$ with $k\mathbf{u} + m\mathbf{u}$.

## Solution

Axiom 8 fails. On the one hand,
$$(k + m)(x, y, z) = ((k + m)^2x, (k + m)^2y, (k + m)^2z),$$
while on the other hand
$$k(x, y, z) + m(x, y, z) = ((k^2 + m^2)x, (k^2 + m^2)y, (k^2 + m^2)z).$$
These differ whenever $(k + m)^2 \neq k^2 + m^2$, for example with $k = m = 1$ and $(x, y, z) = (1, 1, 1)$: $(2)^2 = 4$ versus $1 + 1 = 2$. The other axioms hold: $1\mathbf{u} = \mathbf{u}$ (Axiom 10), $k(m\mathbf{u}) = k(m^2x, m^2y, m^2z) = (k^2m^2x, \ldots) = (km)^2\mathbf{u}$ (Axiom 9), and $k(\mathbf{u} + \mathbf{v}) = k\mathbf{u} + k\mathbf{v}$ because the standard addition is componentwise (Axiom 7).

## Rubric Notes

Official answer (Answers to Exercises, p. A23): 7. Not a vector space, Axiom 8 fails.

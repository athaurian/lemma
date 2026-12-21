---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q144"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex83"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 485 / book p. 471)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-8, state whether the transformation is an isomorphism. No proof required.

5. $(a, b, c, d) \to a + bx + cx^2 + (d + 1)x^3$ from $\mathbb{R}^4$ to $P_3$.

## Hint

Evaluate at the zero vector.

## Solution

No, it is not an isomorphism, because it is not linear. The zero vector $(0,0,0,0)$ maps to $x^3$, not to the zero polynomial, and
$$T(2 \cdot (0,0,0,0)) = T(0,0,0,0) = x^3 \ne 2x^3 = 2T(0,0,0,0).$$
The map is nevertheless one-to-one and onto: $(a,b,c,d)$ is recovered from the coefficients of the image as $a$, $b$, $c$ and $d - 1$. So it is a bijection, but not a linear one, and hence not an isomorphism.

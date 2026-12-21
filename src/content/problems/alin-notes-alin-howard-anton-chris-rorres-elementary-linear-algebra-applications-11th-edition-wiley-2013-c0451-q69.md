---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q69"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex81"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "linear-transformations"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 470 / book p. 456)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-9, determine whether the mapping $T$ is a linear transformation, and if so, find its kernel.

3. $T : \mathbb{R}^3 \to \mathbb{R}$, where $T(\mathbf{u}) = \|\mathbf{u}\|$.

## Hint

Test the two defining properties. A norm is positive and homogeneous only for positive scalars.

## Solution

Not linear. For $\mathbf{u} = (1, 0, 0)$ and the scalar $-1$,
$$T(-\mathbf{u}) = \|-\mathbf{u}\| = 1 \quad \text{but} \quad -T(\mathbf{u}) = -1,$$
so $T(c\mathbf{u}) = cT(\mathbf{u})$ fails for $c = -1$. Additivity also fails: $T((1,0,0) + (0,1,0)) = \sqrt{2}$, while $T(1,0,0) + T(0,1,0) = 2$. Since $T$ is not linear, it has no kernel in the sense of the exercise.

---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q141"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex83"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q141.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 485 / book p. 471)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-8, state whether the transformation is an isomorphism. No proof required.

2. $(x, y) \to (x, y, 0)$ from $\mathbb{R}^2$ to $\mathbb{R}^3$.

## Hint

An isomorphism must be onto, so the dimensions of the two spaces must agree.

## Solution

No, it is not an isomorphism. It is linear and one-to-one, but it is not onto $\mathbb{R}^3$: its range is the $xy$-plane, a subspace of dimension $2$, and for instance $(0,0,1)$ has no preimage. Also $\dim(\mathbb{R}^2) = 2 \ne 3 = \dim(\mathbb{R}^3)$, and isomorphic finite-dimensional spaces must have equal dimensions.

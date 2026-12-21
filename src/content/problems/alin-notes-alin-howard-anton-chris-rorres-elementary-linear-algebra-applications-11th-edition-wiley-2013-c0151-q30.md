---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q30"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.1 (Vectors in 2-Space, 3-Space, and n-Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es31"
question_number: 30
question_label: "30"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 155 / book p. 141)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 29"
    id: alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q29
has_diagram: false
---

## Problem

30. What is the sum of all radial vectors of a regular $n$-sided polygon? (See Exercise 29.)

## Hint

Rotating the polygon by $2\pi/n$ permutes the radial vectors, so their sum is unchanged by that rotation.

## Solution

The sum is $\mathbf{0}$.

Let $\mathbf{s}$ be the sum of the radial vectors from the center to the $n$ vertices. A rotation $R$ of the plane by $2\pi/n$ about the center carries the regular polygon onto itself, so it permutes the radial vectors; therefore $R(\mathbf{s}) = \mathbf{s}$. But a rotation through a nonzero angle fixes only the zero vector, so $\mathbf{s} = \mathbf{0}$. (For even $n$ this also follows by pairing opposite vertices, as in Exercise 29.)

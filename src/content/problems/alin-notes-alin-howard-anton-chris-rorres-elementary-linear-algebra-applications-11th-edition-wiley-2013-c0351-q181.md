---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q181"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q181.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 390 / book p. 376)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11-14, find the coordinate vector $(\mathbf{u})_{S}$ for the vector $\mathbf{u}$ and the basis $S$ that were given in the stated exercise.

**11.** Exercise 7

## Hint

In Exercise 7 the basis $S = \{\mathbf{v}_{1}, \mathbf{v}_{2}, \mathbf{v}_{3}\}$ is orthonormal, so the coordinates of $\mathbf{u}$ are just the inner products $\langle\mathbf{u}, \mathbf{v}_{i}\rangle$.

## Solution

Exercise 7 gives $\mathbf{v}_{1} = \left(-\frac{3}{5}, \frac{4}{5}, 0\right)$, $\mathbf{v}_{2} = \left(\frac{4}{5}, \frac{3}{5}, 0\right)$, $\mathbf{v}_{3} = (0, 0, 1)$ and $\mathbf{u} = (1, -2, 2)$. Because $S$ is orthonormal, the coordinate vector is
$$(\mathbf{u})_{S} = (\langle\mathbf{u}, \mathbf{v}_{1}\rangle, \langle\mathbf{u}, \mathbf{v}_{2}\rangle, \langle\mathbf{u}, \mathbf{v}_{3}\rangle) = \left(-\frac{11}{5}, -\frac{2}{5}, 2\right),$$
matching Exercise 7, where $\mathbf{u} = -\frac{11}{5}\mathbf{v}_{1} - \frac{2}{5}\mathbf{v}_{2} + 2\mathbf{v}_{3}$.

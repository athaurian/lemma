---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q182"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q182.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 390 / book p. 376)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11-14, find the coordinate vector $(\mathbf{u})_{S}$ for the vector $\mathbf{u}$ and the basis $S$ that were given in the stated exercise.

**12.** Exercise 8

## Hint

The basis from Exercise 7 is orthonormal, so the coordinates of $\mathbf{u}$ are the inner products $\langle\mathbf{u}, \mathbf{v}_{i}\rangle$.

## Solution

Exercise 8 uses $\mathbf{u} = (3, -7, 4)$ and the orthonormal basis $\mathbf{v}_{1} = \left(-\frac{3}{5}, \frac{4}{5}, 0\right)$, $\mathbf{v}_{2} = \left(\frac{4}{5}, \frac{3}{5}, 0\right)$, $\mathbf{v}_{3} = (0, 0, 1)$ from Exercise 7. Therefore
$$(\mathbf{u})_{S} = (\langle\mathbf{u}, \mathbf{v}_{1}\rangle, \langle\mathbf{u}, \mathbf{v}_{2}\rangle, \langle\mathbf{u}, \mathbf{v}_{3}\rangle) = \left(-\frac{37}{5}, -\frac{9}{5}, 4\right),$$
matching Exercise 8, where $\mathbf{u} = -\frac{37}{5}\mathbf{v}_{1} - \frac{9}{5}\mathbf{v}_{2} + 4\mathbf{v}_{3}$.

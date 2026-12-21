---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q183"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q183.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 390 / book p. 376)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11-14, find the coordinate vector $(\mathbf{u})_{S}$ for the vector $\mathbf{u}$ and the basis $S$ that were given in the stated exercise.

**13.** Exercise 9

## Hint

The basis in Exercise 9 is orthogonal but not orthonormal, so each coordinate is $\langle\mathbf{u}, \mathbf{v}_{i}\rangle / \|\mathbf{v}_{i}\|^{2}$.

## Solution

Exercise 9 gives $\mathbf{v}_{1} = (2, -2, 1)$, $\mathbf{v}_{2} = (2, 1, -2)$, $\mathbf{v}_{3} = (1, 2, 2)$, each of norm $3$, and $\mathbf{u} = (-1, 0, 2)$. The coordinates relative to the orthogonal basis are
$$(\mathbf{u})_{S} = \left(\frac{\langle\mathbf{u}, \mathbf{v}_{1}\rangle}{9}, \frac{\langle\mathbf{u}, \mathbf{v}_{2}\rangle}{9}, \frac{\langle\mathbf{u}, \mathbf{v}_{3}\rangle}{9}\right) = \left(0, -\frac{2}{3}, \frac{1}{3}\right),$$
matching Exercise 9, where $\mathbf{u} = -\frac{2}{3}\mathbf{v}_{2} + \frac{1}{3}\mathbf{v}_{3}$.

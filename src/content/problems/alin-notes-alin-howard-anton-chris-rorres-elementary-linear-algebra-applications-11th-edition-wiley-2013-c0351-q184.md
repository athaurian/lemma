---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q184"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q184.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 390 / book p. 376)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11-14, find the coordinate vector $(\mathbf{u})_{S}$ for the vector $\mathbf{u}$ and the basis $S$ that were given in the stated exercise.

**14.** Exercise 10

## Hint

The basis in Exercise 10 is orthogonal but not orthonormal, so each coordinate is $\langle\mathbf{u}, \mathbf{v}_{i}\rangle / \|\mathbf{v}_{i}\|^{2}$.

## Solution

Exercise 10 gives the orthogonal basis $\mathbf{v}_{1}$, $\mathbf{v}_{2}$, $\mathbf{v}_{3}$, $\mathbf{v}_{4}$ with squared norms $7, 21, 6, 2$ and $\mathbf{u} = (1, 1, 1, 1)$. Since $\langle\mathbf{u}, \mathbf{v}_{1}\rangle = 1$, $\langle\mathbf{u}, \mathbf{v}_{2}\rangle = 5$, $\langle\mathbf{u}, \mathbf{v}_{3}\rangle = 2$, and $\langle\mathbf{u}, \mathbf{v}_{4}\rangle = 2$, the coordinate vector is
$$(\mathbf{u})_{S} = \left(\frac{1}{7}, \frac{5}{21}, \frac{1}{3}, 1\right),$$
matching Exercise 10, where $\mathbf{u} = \frac{1}{7}\mathbf{v}_{1} + \frac{5}{21}\mathbf{v}_{2} + \frac{1}{3}\mathbf{v}_{3} + \mathbf{v}_{4}$.

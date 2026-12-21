---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q86"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.1, Exercise Set 6.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es61"
question_number: 36
question_label: "36"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q86.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 368 / book p. 354)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 35–36, suppose that $\mathbf{u}$ and $\mathbf{v}$ are vectors in an inner product space. Rewrite the given expression in terms of $\langle \mathbf{u}, \mathbf{v} \rangle$, $\|\mathbf{u}\|^2$, and $\|\mathbf{v}\|^2$.

$$\langle 5\mathbf{u} + 6\mathbf{v}, 4\mathbf{v} - 3\mathbf{u} \rangle$$

## Hint

Expand by additivity and homogeneity in each argument, then replace every $\langle \mathbf{u}, \mathbf{u} \rangle$ by $\|\mathbf{u}\|^2$ and use symmetry.

## Solution

Expand using linearity in the first argument:

$$\langle 5\mathbf{u} + 6\mathbf{v}, 4\mathbf{v} - 3\mathbf{u} \rangle = 5\langle \mathbf{u}, 4\mathbf{v} - 3\mathbf{u} \rangle + 6\langle \mathbf{v}, 4\mathbf{v} - 3\mathbf{u} \rangle.$$

Expand again in the second argument:

$$= 20\langle \mathbf{u}, \mathbf{v} \rangle - 15\langle \mathbf{u}, \mathbf{u} \rangle + 24\langle \mathbf{v}, \mathbf{v} \rangle - 18\langle \mathbf{v}, \mathbf{u} \rangle.$$

Using symmetry $\langle \mathbf{v}, \mathbf{u} \rangle = \langle \mathbf{u}, \mathbf{v} \rangle$, $\langle \mathbf{u}, \mathbf{u} \rangle = \|\mathbf{u}\|^2$, and $\langle \mathbf{v}, \mathbf{v} \rangle = \|\mathbf{v}\|^2$,

$$\langle 5\mathbf{u} + 6\mathbf{v}, 4\mathbf{v} - 3\mathbf{u} \rangle = 2\langle \mathbf{u}, \mathbf{v} \rangle - 15\|\mathbf{u}\|^2 + 24\|\mathbf{v}\|^2.$$

---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q77"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.1, Exercise Set 6.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es61"
question_number: 27
question_label: "27"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q77.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 367 / book p. 353)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 27–28, suppose that $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{w}$ are vectors in an inner product space such that

$$\langle \mathbf{u}, \mathbf{v} \rangle = 2, \quad \langle \mathbf{v}, \mathbf{w} \rangle = -6, \quad \langle \mathbf{u}, \mathbf{w} \rangle = -3$$

$$\|\mathbf{u}\| = 1, \quad \|\mathbf{v}\| = 2, \quad \|\mathbf{w}\| = 7.$$

Evaluate the given expression.

(a) $\langle 2\mathbf{v} - \mathbf{w}, 3\mathbf{u} + 2\mathbf{w} \rangle$

(b) $\|\mathbf{u} + \mathbf{v}\|$

## Hint

Use additivity and homogeneity in each argument, together with symmetry $\langle \mathbf{x}, \mathbf{y} \rangle = \langle \mathbf{y}, \mathbf{x} \rangle$ and $\|\mathbf{x}\|^2 = \langle \mathbf{x}, \mathbf{x} \rangle$.

## Solution

(a) Expand using linearity in both arguments and symmetry:

$$\langle 2\mathbf{v} - \mathbf{w}, 3\mathbf{u} + 2\mathbf{w} \rangle = 6\langle \mathbf{v}, \mathbf{u} \rangle + 4\langle \mathbf{v}, \mathbf{w} \rangle - 3\langle \mathbf{w}, \mathbf{u} \rangle - 2\langle \mathbf{w}, \mathbf{w} \rangle.$$

Substituting the given values,

$$= 6(2) + 4(-6) - 3(-3) - 2(49) = 12 - 24 + 9 - 98 = -101.$$

(b) $\|\mathbf{u} + \mathbf{v}\|^2 = \langle \mathbf{u} + \mathbf{v}, \mathbf{u} + \mathbf{v} \rangle = \|\mathbf{u}\|^2 + 2\langle \mathbf{u}, \mathbf{v} \rangle + \|\mathbf{v}\|^2 = 1 + 4 + 4 = 9$,

so $\|\mathbf{u} + \mathbf{v}\| = 3$.

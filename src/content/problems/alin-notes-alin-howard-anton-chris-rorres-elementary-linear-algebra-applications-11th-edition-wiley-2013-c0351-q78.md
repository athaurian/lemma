---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q78"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.1, Exercise Set 6.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es61"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q78.py"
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

(a) $\langle \mathbf{u} - \mathbf{v} - 2\mathbf{w}, 4\mathbf{u} + \mathbf{v} \rangle$

(b) $\|2\mathbf{w} - \mathbf{v}\|$

## Hint

Use additivity and homogeneity in each argument, together with symmetry $\langle \mathbf{x}, \mathbf{y} \rangle = \langle \mathbf{y}, \mathbf{x} \rangle$ and $\|\mathbf{x}\|^2 = \langle \mathbf{x}, \mathbf{x} \rangle$.

## Solution

(a) Expand using linearity in both arguments and symmetry:

$$\langle \mathbf{u} - \mathbf{v} - 2\mathbf{w}, 4\mathbf{u} + \mathbf{v} \rangle = 4\|\mathbf{u}\|^2 + \langle \mathbf{u}, \mathbf{v} \rangle - 4\langle \mathbf{v}, \mathbf{u} \rangle - \|\mathbf{v}\|^2 - 8\langle \mathbf{w}, \mathbf{u} \rangle - 2\langle \mathbf{w}, \mathbf{v} \rangle.$$

Substituting the given values,

$$= 4(1) + 2 - 4(2) - 4 - 8(-3) - 2(-6) = 4 + 2 - 8 - 4 + 24 + 12 = 30.$$

(b) $\|2\mathbf{w} - \mathbf{v}\|^2 = 4\|\mathbf{w}\|^2 - 4\langle \mathbf{w}, \mathbf{v} \rangle + \|\mathbf{v}\|^2 = 4(49) - 4(-6) + 4 = 196 + 24 + 4 = 224$,

so $\|2\mathbf{w} - \mathbf{v}\| = \sqrt{224} = 4\sqrt{14}$.

---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q51"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.1, Exercise Set 6.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es61"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q51.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 367 / book p. 353)"
rubric_files: []
has_diagram: false
---

## Problem

Let $R^2$ have the weighted Euclidean inner product

$$\langle \mathbf{u}, \mathbf{v} \rangle = 2u_1v_1 + 3u_2v_2$$

and let

$$\mathbf{u} = (1, 1), \qquad \mathbf{v} = (3, 2), \qquad \mathbf{w} = (0, -1), \qquad k = 3.$$

Compute the stated quantities.

(a) $\langle \mathbf{u}, \mathbf{v} \rangle$

(b) $\langle k\mathbf{v}, \mathbf{w} \rangle$

(c) $\langle \mathbf{u} + \mathbf{v}, \mathbf{w} \rangle$

(d) $\|\mathbf{v}\|$

(e) $d(\mathbf{u}, \mathbf{v})$

(f) $\|\mathbf{u} - k\mathbf{v}\|$

## Hint

Use the weighted inner product with weights $2$ and $3$, and recall that $\|\mathbf{v}\| = \sqrt{\langle \mathbf{v}, \mathbf{v} \rangle}$ and $d(\mathbf{u}, \mathbf{v}) = \|\mathbf{u} - \mathbf{v}\|$.

## Solution

Here $\langle \mathbf{a}, \mathbf{b} \rangle = 2a_1b_1 + 3a_2b_2$.

(a) $\langle \mathbf{u}, \mathbf{v} \rangle = 2(1)(3) + 3(1)(2) = 6 + 6 = 12$.

(b) $k\mathbf{v} = (9, 6)$, so $\langle k\mathbf{v}, \mathbf{w} \rangle = 2(9)(0) + 3(6)(-1) = -18$.

(c) $\mathbf{u} + \mathbf{v} = (4, 3)$, so $\langle \mathbf{u} + \mathbf{v}, \mathbf{w} \rangle = 2(4)(0) + 3(3)(-1) = -9$.

(d) $\|\mathbf{v}\| = \sqrt{\langle \mathbf{v}, \mathbf{v} \rangle} = \sqrt{2(3)(3) + 3(2)(2)} = \sqrt{18 + 12} = \sqrt{30}$.

(e) $\mathbf{u} - \mathbf{v} = (-2, -1)$, so $d(\mathbf{u}, \mathbf{v}) = \sqrt{2(4) + 3(1)} = \sqrt{11}$.

(f) $\mathbf{u} - k\mathbf{v} = (-8, -5)$, so $\|\mathbf{u} - k\mathbf{v}\| = \sqrt{2(64) + 3(25)} = \sqrt{203}$.

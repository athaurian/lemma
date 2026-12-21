---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q52"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.1, Exercise Set 6.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es61"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q52.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 367 / book p. 353)"
rubric_files: []
has_diagram: false
---

## Problem

Follow the directions of Exercise 1 using the weighted Euclidean inner product

$$\langle \mathbf{u}, \mathbf{v} \rangle = \frac{1}{2}u_1v_1 + 5u_2v_2$$

## Hint

Repeat the six computations of Exercise 1 with the weights $\frac{1}{2}$ and $5$, using $\mathbf{u} = (1, 1)$, $\mathbf{v} = (3, 2)$, $\mathbf{w} = (0, -1)$, and $k = 3$.

## Solution

Here $\langle \mathbf{a}, \mathbf{b} \rangle = \frac{1}{2}a_1b_1 + 5a_2b_2$.

(a) $\langle \mathbf{u}, \mathbf{v} \rangle = \frac{1}{2}(1)(3) + 5(1)(2) = \frac{3}{2} + 10 = \frac{23}{2}$.

(b) $k\mathbf{v} = (9, 6)$, so $\langle k\mathbf{v}, \mathbf{w} \rangle = \frac{1}{2}(9)(0) + 5(6)(-1) = -30$.

(c) $\mathbf{u} + \mathbf{v} = (4, 3)$, so $\langle \mathbf{u} + \mathbf{v}, \mathbf{w} \rangle = \frac{1}{2}(4)(0) + 5(3)(-1) = -15$.

(d) $\|\mathbf{v}\| = \sqrt{\frac{1}{2}(9) + 5(4)} = \sqrt{\frac{49}{2}} = \frac{7}{\sqrt{2}} = \frac{7\sqrt{2}}{2}$.

(e) $\mathbf{u} - \mathbf{v} = (-2, -1)$, so $d(\mathbf{u}, \mathbf{v}) = \sqrt{\frac{1}{2}(4) + 5(1)} = \sqrt{7}$.

(f) $\mathbf{u} - k\mathbf{v} = (-8, -5)$, so $\|\mathbf{u} - k\mathbf{v}\| = \sqrt{\frac{1}{2}(64) + 5(25)} = \sqrt{32 + 125} = \sqrt{157}$.

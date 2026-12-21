---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q70"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es32"
question_number: 36
question_label: "TF"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: ["True","True","False","True","True","False","False","False","True","True"]
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 168 / book p. 154)"
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 169 / book p. 155)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(j) determine whether the statement is true or false, and justify your answer.

(a) If each component of a vector in $\mathbb{R}^3$ is doubled, the norm of that vector is doubled.

(b) In $\mathbb{R}^2$, the vectors of norm 5 whose initial points are at the origin have terminal points lying on a circle of radius 5 centered at the origin.

(c) Every vector in $\mathbb{R}^n$ has a positive norm.

(d) If $\mathbf{v}$ is a nonzero vector in $\mathbb{R}^n$, there are exactly two unit vectors that are parallel to $\mathbf{v}$.

(e) If $\lVert\mathbf{u}\rVert = 2$, $\lVert\mathbf{v}\rVert = 1$, and $\mathbf{u}\cdot\mathbf{v} = 1$, then the angle between $\mathbf{u}$ and $\mathbf{v}$ is $\pi/3$ radians.

(f) The expressions $(\mathbf{u}\cdot\mathbf{v}) + \mathbf{w}$ and $\mathbf{u}\cdot(\mathbf{v} + \mathbf{w})$ are both meaningful and equal to each other.

(g) If $\mathbf{u}\cdot\mathbf{v} = \mathbf{u}\cdot\mathbf{w}$, then $\mathbf{v} = \mathbf{w}$.

(h) If $\mathbf{u}\cdot\mathbf{v} = 0$, then either $\mathbf{u} = \mathbf{0}$ or $\mathbf{v} = \mathbf{0}$.

(i) In $\mathbb{R}^2$, if $\mathbf{u}$ lies in the first quadrant and $\mathbf{v}$ lies in the third quadrant, then $\mathbf{u}\cdot\mathbf{v}$ cannot be positive.

(j) For all vectors $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{w}$ in $\mathbb{R}^n$, we have $\lVert\mathbf{u} + \mathbf{v} + \mathbf{w}\rVert \le \lVert\mathbf{u}\rVert + \lVert\mathbf{v}\rVert + \lVert\mathbf{w}\rVert$.

## Hint

A "must" statement falls to one counterexample; identities and inequalities usually follow from the algebraic properties of the dot product and norm.

## Solution

(a) True. $\lVert2\mathbf{v}\rVert = |2|\,\lVert\mathbf{v}\rVert = 2\lVert\mathbf{v}\rVert$ by Theorem 3.2.1(c).

(b) True. These terminal points are exactly the points at distance 5 from the origin.

(c) False. The zero vector has norm 0.

(d) True. They are $\pm\mathbf{v}/\lVert\mathbf{v}\rVert$.

(e) True. $\cos\theta = \dfrac{\mathbf{u}\cdot\mathbf{v}}{\lVert\mathbf{u}\rVert\lVert\mathbf{v}\rVert} = \dfrac{1}{2}$, so $\theta = \pi/3$.

(f) False. $\mathbf{u}\cdot(\mathbf{v} + \mathbf{w})$ is a scalar, while $(\mathbf{u}\cdot\mathbf{v}) + \mathbf{w}$ is a vector (scalar plus vector).

(g) False. For $\mathbf{u} = \mathbf{0}$ any $\mathbf{v}, \mathbf{w}$ satisfy the hypothesis, and with $\mathbf{u} = (1, 0)$, $\mathbf{v} = (0, 1)$, $\mathbf{w} = (0, 2)$ both dot products are 0 but $\mathbf{v} \ne \mathbf{w}$.

(h) False. $(1, 0)\cdot(0, 1) = 0$ with both vectors nonzero.

(i) True. In the first quadrant both components of $\mathbf{u}$ are $\ge 0$, in the third both components of $\mathbf{v}$ are $\le 0$, so every product $u_i v_i \le 0$ and the sum cannot be positive.

(j) True. Apply the triangle inequality twice: $\lVert\mathbf{u} + \mathbf{v} + \mathbf{w}\rVert \le \lVert\mathbf{u} + \mathbf{v}\rVert + \lVert\mathbf{w}\rVert \le \lVert\mathbf{u}\rVert + \lVert\mathbf{v}\rVert + \lVert\mathbf{w}\rVert$.

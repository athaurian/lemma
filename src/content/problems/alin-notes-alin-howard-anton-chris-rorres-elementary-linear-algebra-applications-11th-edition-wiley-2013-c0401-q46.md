---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q46"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 6 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-supp6"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 414 / book p. 400)"
rubric_files: []
has_diagram: false
---

## Problem

10. If $\mathbf{u}$ and $\mathbf{v}$ are vectors in an inner product space $V$, then $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{u}-\mathbf{v}$ can be regarded as sides of a "triangle" in $V$ (see the accompanying figure). Prove that the law of cosines holds for any such triangle, that is,
$$\|\mathbf{u}-\mathbf{v}\|^2 = \|\mathbf{u}\|^2 + \|\mathbf{v}\|^2 - 2\|\mathbf{u}\|\|\mathbf{v}\|\cos\theta$$
where $\theta$ is the angle between $\mathbf{u}$ and $\mathbf{v}$.

## Hint

Expand $\langle \mathbf{u}-\mathbf{v}, \mathbf{u}-\mathbf{v}\rangle$ and use $\langle \mathbf{u},\mathbf{v}\rangle = \|\mathbf{u}\|\|\mathbf{v}\|\cos\theta$.

## Solution

$$\|\mathbf{u}-\mathbf{v}\|^2 = \langle \mathbf{u}-\mathbf{v}, \mathbf{u}-\mathbf{v}\rangle = \langle \mathbf{u},\mathbf{u}\rangle - 2\langle \mathbf{u},\mathbf{v}\rangle + \langle \mathbf{v},\mathbf{v}\rangle = \|\mathbf{u}\|^2 + \|\mathbf{v}\|^2 - 2\langle \mathbf{u},\mathbf{v}\rangle.$$
By the definition of the angle between two vectors, $\langle \mathbf{u},\mathbf{v}\rangle = \|\mathbf{u}\|\|\mathbf{v}\|\cos\theta$, so
$$\|\mathbf{u}-\mathbf{v}\|^2 = \|\mathbf{u}\|^2 + \|\mathbf{v}\|^2 - 2\|\mathbf{u}\|\|\mathbf{v}\|\cos\theta.$$

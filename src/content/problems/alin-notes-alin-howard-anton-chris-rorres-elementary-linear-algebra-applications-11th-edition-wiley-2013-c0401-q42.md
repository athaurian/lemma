---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q42"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 6 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-supp6"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 413 / book p. 399)"
rubric_files: []
has_diagram: false
---

## Problem

6. Show that if $\mathbf{x}$ and $\mathbf{y}$ are vectors in an inner product space and $c$ is any scalar, then
$$\|c\mathbf{x} + \mathbf{y}\|^2 = c^2\|\mathbf{x}\|^2 + 2c\langle \mathbf{x}, \mathbf{y}\rangle + \|\mathbf{y}\|^2$$

## Hint

Expand $\langle c\mathbf{x}+\mathbf{y}, c\mathbf{x}+\mathbf{y}\rangle$ using bilinearity and symmetry.

## Solution

$$\|c\mathbf{x}+\mathbf{y}\|^2 = \langle c\mathbf{x}+\mathbf{y}, c\mathbf{x}+\mathbf{y}\rangle = c^2\langle \mathbf{x},\mathbf{x}\rangle + c\langle \mathbf{x},\mathbf{y}\rangle + c\langle \mathbf{y},\mathbf{x}\rangle + \langle \mathbf{y},\mathbf{y}\rangle.$$
Since $\langle \mathbf{x},\mathbf{y}\rangle = \langle \mathbf{y},\mathbf{x}\rangle$ and $\langle \mathbf{x},\mathbf{x}\rangle = \|\mathbf{x}\|^2$, $\langle \mathbf{y},\mathbf{y}\rangle = \|\mathbf{y}\|^2$,
$$\|c\mathbf{x}+\mathbf{y}\|^2 = c^2\|\mathbf{x}\|^2 + 2c\langle \mathbf{x},\mathbf{y}\rangle + \|\mathbf{y}\|^2.$$

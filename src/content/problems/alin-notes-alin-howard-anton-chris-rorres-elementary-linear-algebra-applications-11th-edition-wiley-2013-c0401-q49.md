---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q49"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 6 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-supp6"
question_number: 13
question_label: "13"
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

13. Let $\mathbf{u}$ be a vector in an inner product space $V$, and let $\{\mathbf{v}_1, \mathbf{v}_2, \dots, \mathbf{v}_n\}$ be an orthonormal basis for $V$. Show that if $\alpha_i$ is the angle between $\mathbf{u}$ and $\mathbf{v}_i$, then
$$\cos^2\alpha_1 + \cos^2\alpha_2 + \cdots + \cos^2\alpha_n = 1$$

## Hint

$\cos\alpha_i = \langle \mathbf{u}, \mathbf{v}_i\rangle/\|\mathbf{u}\|$, and Parseval gives $\|\mathbf{u}\|^2 = \sum\langle \mathbf{u}, \mathbf{v}_i\rangle^2$.

## Solution

Since $\|\mathbf{v}_i\| = 1$,
$$\cos\alpha_i = \frac{\langle \mathbf{u}, \mathbf{v}_i\rangle}{\|\mathbf{u}\|\|\mathbf{v}_i\|} = \frac{\langle \mathbf{u}, \mathbf{v}_i\rangle}{\|\mathbf{u}\|}.$$
Because $\{\mathbf{v}_i\}$ is an orthonormal basis, $\|\mathbf{u}\|^2 = \sum_{i=1}^n \langle \mathbf{u}, \mathbf{v}_i\rangle^2$. Hence
$$\sum_{i=1}^n \cos^2\alpha_i = \frac{\sum_{i=1}^n \langle \mathbf{u}, \mathbf{v}_i\rangle^2}{\|\mathbf{u}\|^2} = \frac{\|\mathbf{u}\|^2}{\|\mathbf{u}\|^2} = 1.$$

---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q47"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 6 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-supp6"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "vectors-in-plane-and-space"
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

11. (a) As shown in Figure 3.2.6, the vectors $(k, 0, 0)$, $(0, k, 0)$, and $(0, 0, k)$ form the edges of a cube in $R^3$ with diagonal $(k, k, k)$. Similarly, the vectors
$$(k, 0, 0, \dots, 0), \quad (0, k, 0, \dots, 0), \quad \dots, \quad (0, 0, 0, \dots, k)$$
can be regarded as edges of a "cube" in $R^n$ with diagonal $(k, k, k, \dots, k)$. Show that each of the above edges makes an angle of $\theta$ with the diagonal, where $\cos\theta = 1/\sqrt{n}$.

(b) (Calculus required) What happens to the angle $\theta$ in part (a) as the dimension of $R^n$ approaches $\infty$?

## Hint

Use $\cos\theta = \dfrac{\mathbf{a}\cdot\mathbf{d}}{\|\mathbf{a}\|\|\mathbf{d}\|}$ with $\mathbf{a} = k\mathbf{e}_i$ and $\mathbf{d} = (k,\dots,k)$.

## Solution

(a) Take an edge $\mathbf{a} = k\mathbf{e}_i$ and the diagonal $\mathbf{d} = (k, k, \dots, k)$. Then $\mathbf{a}\cdot\mathbf{d} = k^2$, $\|\mathbf{a}\| = k$, and $\|\mathbf{d}\| = k\sqrt{n}$, so
$$\cos\theta = \frac{k^2}{k\cdot k\sqrt{n}} = \frac{1}{\sqrt{n}}.$$
(b) As $n \to \infty$, $\cos\theta = 1/\sqrt{n} \to 0$, hence $\theta \to \pi/2$. The edge becomes nearly perpendicular to the diagonal in high dimension.

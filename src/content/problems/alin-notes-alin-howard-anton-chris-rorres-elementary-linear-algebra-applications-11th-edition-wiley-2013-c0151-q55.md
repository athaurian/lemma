---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q55"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es32"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 167 / book p. 153)"
rubric_files: []
references: []
has_diagram: false
---

## Problem

21. Use Formula (13) to show that the direction cosines of a vector $\mathbf{v} = (v_1, v_2, v_3)$ in $\mathbb{R}^3$ are

$$\cos\alpha = \frac{v_1}{\lVert\mathbf{v}\rVert}, \quad \cos\beta = \frac{v_2}{\lVert\mathbf{v}\rVert}, \quad \cos\gamma = \frac{v_3}{\lVert\mathbf{v}\rVert}$$

## Hint

Apply $\cos\theta = \dfrac{\mathbf{v}\cdot\mathbf{w}}{\lVert\mathbf{v}\rVert\lVert\mathbf{w}\rVert}$ with $\mathbf{w} = \mathbf{i}, \mathbf{j}, \mathbf{k}$.

## Solution

Let $\alpha$ be the angle between $\mathbf{v}$ and $\mathbf{i} = (1, 0, 0)$. Since $\lVert\mathbf{i}\rVert = 1$ and $\mathbf{v}\cdot\mathbf{i} = v_1$, Formula (13) gives

$$\cos\alpha = \frac{\mathbf{v}\cdot\mathbf{i}}{\lVert\mathbf{v}\rVert\,\lVert\mathbf{i}\rVert} = \frac{v_1}{\lVert\mathbf{v}\rVert}.$$

The same computation with $\mathbf{j}$ and $\mathbf{k}$ gives $\cos\beta = v_2/\lVert\mathbf{v}\rVert$ and $\cos\gamma = v_3/\lVert\mathbf{v}\rVert$.

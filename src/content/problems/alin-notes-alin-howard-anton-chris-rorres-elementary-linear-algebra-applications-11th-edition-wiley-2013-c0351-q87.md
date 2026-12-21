---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q87"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.1, Exercise Set 6.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es61"
question_number: 37
question_label: "37"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q87.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 368 / book p. 354)"
rubric_files: []
has_diagram: false
---

## Problem

(Calculus required) Let the vector space $P_2$ have the inner product

$$\langle \mathbf{p}, \mathbf{q} \rangle = \int_{-1}^{1} p(x)q(x)\,dx$$

Find the following for $\mathbf{p} = 1$ and $\mathbf{q} = x^2$.

(a) $\langle \mathbf{p}, \mathbf{q} \rangle$

(b) $d(\mathbf{p}, \mathbf{q})$

(c) $\|\mathbf{p}\|$

(d) $\|\mathbf{q}\|$

## Hint

Use $\|\mathbf{p}\| = \sqrt{\langle \mathbf{p}, \mathbf{p} \rangle}$ and $d(\mathbf{p}, \mathbf{q}) = \|\mathbf{p} - \mathbf{q}\|$, computing each inner product as a definite integral.

## Solution

(a) $\langle \mathbf{p}, \mathbf{q} \rangle = \int_{-1}^{1} 1 \cdot x^2\,dx = \left[\frac{x^3}{3}\right]_{-1}^{1} = \frac{1}{3} - \left(-\frac{1}{3}\right) = \frac{2}{3}$.

(b) $\mathbf{p} - \mathbf{q} = 1 - x^2$, so
$$d(\mathbf{p}, \mathbf{q})^2 = \int_{-1}^{1}(1 - x^2)^2\,dx = \int_{-1}^{1}(1 - 2x^2 + x^4)\,dx = 2 - \frac{4}{3} + \frac{2}{5} = \frac{16}{15},$$
hence $d(\mathbf{p}, \mathbf{q}) = \frac{4}{\sqrt{15}} = \frac{4\sqrt{15}}{15}$.

(c) $\|\mathbf{p}\|^2 = \int_{-1}^{1} 1\,dx = 2$, so $\|\mathbf{p}\| = \sqrt{2}$.

(d) $\|\mathbf{q}\|^2 = \int_{-1}^{1} x^4\,dx = \frac{2}{5}$, so $\|\mathbf{q}\| = \sqrt{\frac{2}{5}} = \frac{\sqrt{10}}{5}$.

---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q80"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex71"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q80.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 422 / book p. 408)"
rubric_files: []
has_diagram: false
---

## Problem

23. The set $S = \left\{\frac{1}{\sqrt{3}}, \frac{1}{\sqrt{2}}x, \sqrt{\frac{3}{2}}x^2 - \sqrt{\frac{2}{3}}\right\}$ is an orthonormal basis for $P_2$ with respect to the evaluation inner product at the points $x_0 = -1$, $x_1 = 0$, $x_2 = 1$. Let $\mathbf{p} = p(x) = 1 + x + x^2$ and $\mathbf{q} = q(x) = 2x - x^2$.
(a) Find $(\mathbf{p})_S$ and $(\mathbf{q})_S$.
(b) Use Theorem 7.1.4 to compute $\|\mathbf{p}\|$, $d(\mathbf{p}, \mathbf{q})$ and $\langle \mathbf{p}, \mathbf{q}\rangle$.

## Hint

For an orthonormal basis, coordinate $i$ is the inner product with the $i$-th basis vector. Here $\langle f, g\rangle = f(-1)g(-1) + f(0)g(0) + f(1)g(1)$.

## Solution

The evaluation inner product is $\langle f, g\rangle = f(-1)g(-1) + f(0)g(0) + f(1)g(1)$.

(a) Since $S$ is orthonormal, each coordinate is an inner product with a basis vector. With $p(-1) = 1$, $p(0) = 1$, $p(1) = 3$,
$$(\mathbf{p})_S = \left(\frac{5}{\sqrt{3}}, \sqrt{2}, \frac{2}{\sqrt{6}}\right).$$
With $q(-1) = -3$, $q(0) = 0$, $q(1) = 1$,
$$(\mathbf{q})_S = \left(-\frac{2}{\sqrt{3}}, 2\sqrt{2}, -\frac{2}{\sqrt{6}}\right).$$

(b) By Theorem 7.1.4,
$$\|\mathbf{p}\| = \sqrt{\frac{25}{3} + 2 + \frac{4}{6}} = \sqrt{11},$$
$$\langle \mathbf{p}, \mathbf{q}\rangle = \frac{5}{\sqrt{3}}\left(-\frac{2}{\sqrt{3}}\right) + \sqrt{2}(2\sqrt{2}) + \frac{2}{\sqrt{6}}\left(-\frac{2}{\sqrt{6}}\right) = -\frac{10}{3} + 4 - \frac{2}{3} = 0,$$
$$d(\mathbf{p}, \mathbf{q}) = \|(7/\sqrt{3}, -\sqrt{2}, 4/\sqrt{6})\| = \sqrt{\frac{49}{3} + 2 + \frac{16}{6}} = \sqrt{21}.$$
Direct evaluation confirms these values. For example, $\|\mathbf{p}\|^2 = 1+1+9 = 11$ and $\langle \mathbf{p}, \mathbf{q}\rangle = -3+0+3 = 0$. Also $\|\mathbf{p}-\mathbf{q}\|^2 = 16+1+4 = 21$.

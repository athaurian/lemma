---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q88"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.1, Exercise Set 6.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es61"
question_number: 38
question_label: "38"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q88.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 368 / book p. 354)"
rubric_files: []
has_diagram: false
---

## Problem

(Calculus required) Let the vector space $P_3$ have the inner product

$$\langle \mathbf{p}, \mathbf{q} \rangle = \int_{-1}^{1} p(x)q(x)\,dx$$

Find the following for $\mathbf{p} = 2x^3$ and $\mathbf{q} = 1 - x^3$.

(a) $\langle \mathbf{p}, \mathbf{q} \rangle$

(b) $d(\mathbf{p}, \mathbf{q})$

(c) $\|\mathbf{p}\|$

(d) $\|\mathbf{q}\|$

## Hint

Use $\|\mathbf{p}\| = \sqrt{\langle \mathbf{p}, \mathbf{p} \rangle}$ and $d(\mathbf{p}, \mathbf{q}) = \|\mathbf{p} - \mathbf{q}\|$, computing each inner product as a definite integral.

## Solution

(a)
$$\langle \mathbf{p}, \mathbf{q} \rangle = \int_{-1}^{1} 2x^3(1 - x^3)\,dx = \int_{-1}^{1}(2x^3 - 2x^6)\,dx = 0 - 2\left(\frac{2}{7}\right) = -\frac{4}{7}.$$

(b) $\mathbf{p} - \mathbf{q} = 2x^3 - 1 + x^3 = 3x^3 - 1$, so
$$d(\mathbf{p}, \mathbf{q})^2 = \int_{-1}^{1}(3x^3 - 1)^2\,dx = \int_{-1}^{1}(9x^6 - 6x^3 + 1)\,dx = \frac{18}{7} + 2 = \frac{32}{7},$$
hence $d(\mathbf{p}, \mathbf{q}) = \sqrt{\frac{32}{7}} = \frac{4\sqrt{14}}{7}$.

(c) $\|\mathbf{p}\|^2 = \int_{-1}^{1} 4x^6\,dx = \frac{8}{7}$, so $\|\mathbf{p}\| = \sqrt{\frac{8}{7}} = \frac{2\sqrt{14}}{7}$.

(d) $\|\mathbf{q}\|^2 = \int_{-1}^{1}(1 - x^3)^2\,dx = \int_{-1}^{1}(1 - 2x^3 + x^6)\,dx = 2 + \frac{2}{7} = \frac{16}{7}$, so $\|\mathbf{q}\| = \sqrt{\frac{16}{7}} = \frac{4\sqrt{7}}{7}$.

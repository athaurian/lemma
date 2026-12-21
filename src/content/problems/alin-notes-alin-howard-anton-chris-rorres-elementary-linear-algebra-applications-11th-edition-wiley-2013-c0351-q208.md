---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q208"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 38
question_label: "38"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q208.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 391 / book p. 377)"
rubric_files: []
has_diagram: false
---

## Problem

Verify that the set of vectors $\{(1, 0), (0, 1)\}$ is orthogonal with respect to the inner product $\langle\mathbf{u}, \mathbf{v}\rangle = 4u_{1}v_{1} + u_{2}v_{2}$ on $R^{2}$. Then convert it to an orthonormal set by normalizing the vectors.

## Hint

Compute the inner product of the two vectors with the weighted formula, then divide each vector by its norm with respect to that same formula.

## Solution

The two vectors are orthogonal, since
$$\langle(1, 0), (0, 1)\rangle = 4 \cdot 1 \cdot 0 + 1 \cdot 0 \cdot 1 = 0.$$
Their norms with respect to this inner product are
$$\|(1, 0)\| = \sqrt{4 \cdot 1^{2} + 0^{2}} = 2, \qquad \|(0, 1)\| = \sqrt{0^{2} + 1^{2}} = 1.$$
Normalizing gives the orthonormal set
$$\left\{\left(\frac{1}{2}, 0\right), (0, 1)\right\}.$$

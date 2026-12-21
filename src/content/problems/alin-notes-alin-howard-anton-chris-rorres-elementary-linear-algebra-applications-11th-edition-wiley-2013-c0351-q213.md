---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q213"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 43
question_label: "43"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q213.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 391 / book p. 377)"
rubric_files: []
has_diagram: false
---

## Problem

(Calculus required) Let $P_{2}$ have the inner product
$$\langle p, q\rangle = \int_{0}^{1} p(x)q(x)\,dx$$
Apply the Gram-Schmidt process to transform the standard basis $S = \{1, x, x^{2}\}$ into an orthonormal basis.

## Hint

Compute every inner product as a definite integral over $[0, 1]$. Start from $\mathbf{v}_{1} = 1$ and subtract projections one vector at a time.

## Solution

Step 1. $\mathbf{v}_{1} = 1$, with $\|\mathbf{v}_{1}\|^{2} = \int_{0}^{1} 1\,dx = 1$.

Step 2. $\langle x, 1\rangle = \int_{0}^{1} x\,dx = \frac{1}{2}$, so $\mathbf{v}_{2} = x - \frac{1}{2}$, with
$$\|\mathbf{v}_{2}\|^{2} = \int_{0}^{1} \left(x - \frac{1}{2}\right)^{2} dx = \frac{1}{12}.$$

Step 3. Here $\langle x^{2}, 1\rangle = \frac{1}{3}$ and $\langle x^{2}, x - \frac{1}{2}\rangle = \int_{0}^{1} \left(x^{3} - \frac{x^{2}}{2}\right) dx = \frac{1}{4} - \frac{1}{6} = \frac{1}{12}$, so
$$\mathbf{v}_{3} = x^{2} - \frac{1}{3} - \frac{1/12}{1/12}\left(x - \frac{1}{2}\right) = x^{2} - x + \frac{1}{6},$$
with $\|\mathbf{v}_{3}\|^{2} = \int_{0}^{1} \left(x^{2} - x + \frac{1}{6}\right)^{2} dx = \frac{1}{180}$.

Normalizing gives the orthonormal basis
$$\mathbf{e}_{1} = 1, \qquad \mathbf{e}_{2} = \sqrt{3}(2x - 1), \qquad \mathbf{e}_{3} = \sqrt{5}(6x^{2} - 6x + 1).$$

---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q32"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q32.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 458 / book p. 444)"
rubric_files: []
has_diagram: false
---

## Problem

29. Show that
$$A = \frac{1}{\sqrt{2}}\begin{bmatrix} e^{i\theta} & e^{-i\theta} \\ i e^{i\theta} & -i e^{-i\theta} \end{bmatrix}$$
is unitary for all real values of $\theta$. [Note: See Formula (17) in Appendix B for the definition of $e^{i\theta}$.]

## Hint

Use $|e^{i\theta}| = 1$ and the fact that the rows of $A$ must be orthonormal.

## Solution

Let $r_1 = \frac{1}{\sqrt2}(e^{i\theta}, e^{-i\theta})$ and $r_2 = \frac{1}{\sqrt2}(i e^{i\theta}, -i e^{-i\theta})$ be the rows. Since $|e^{i\theta}| = |e^{-i\theta}| = 1$,
$$\|r_1\|^2 = \frac{1}{2}(1+1) = 1, \qquad \|r_2\|^2 = \frac{1}{2}(1+1) = 1.$$
For the cross term, $\overline{i e^{i\theta}} = -i e^{-i\theta}$ and $\overline{-i e^{-i\theta}} = i e^{i\theta}$, so
$$r_1 \cdot r_2 = \frac{1}{2}\left(e^{i\theta}(-i e^{-i\theta}) + e^{-i\theta}(i e^{i\theta})\right) = \frac{1}{2}(-i + i) = 0.$$
The rows are orthonormal, hence $A$ is unitary for every real $\theta$ (Theorem 7.5.3(e)).

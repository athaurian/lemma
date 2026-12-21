---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q146"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 36
question_label: "36"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q146.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 376 / book p. 362)"
rubric_files: []
has_diagram: false
---

## Problem

36. (Calculus required) Let $C[-1, 1]$ have the inner product in Exercise 33.

(a) Show that the vectors
$$p = p(x) = x \quad \text{and} \quad q = q(x) = x^2 - 1$$
are orthogonal.

(b) Show that the vectors in part (a) satisfy the Theorem of Pythagoras.

## Hint

The inner product is $\langle p, q\rangle = \int_{-1}^{1} p(x)q(x)\,dx$. The integrand in (a) is odd. For (b) check $\|p + q\|^2 = \|p\|^2 + \|q\|^2$.

## Solution

(a)
$$\langle p, q\rangle = \int_{-1}^{1} x(x^2 - 1)\,dx = \int_{-1}^{1} (x^3 - x)\,dx = 0,$$
since $x^3 - x$ is an odd function integrated over a symmetric interval. Hence $p$ and $q$ are orthogonal.

(b) For orthogonal vectors the Theorem of Pythagoras says $\|p + q\|^2 = \|p\|^2 + \|q\|^2$. Here
$$\|p\|^2 = \int_{-1}^{1} x^2\,dx = \frac{2}{3}, \qquad \|q\|^2 = \int_{-1}^{1} (x^2 - 1)^2\,dx = \int_{-1}^{1} (x^4 - 2x^2 + 1)\,dx = \frac{2}{5} - \frac{4}{3} + 2 = \frac{16}{15}.$$
Since $p + q = x^2 + x - 1$,
$$\|p + q\|^2 = \int_{-1}^{1} (x^2 + x - 1)^2\,dx = \int_{-1}^{1} (x^4 + 2x^3 - x^2 - 2x + 1)\,dx = \frac{2}{5} - \frac{2}{3} + 2 = \frac{26}{15}.$$
And indeed $\|p\|^2 + \|q\|^2 = \frac{2}{3} + \frac{16}{15} = \frac{10}{15} + \frac{16}{15} = \frac{26}{15}$.

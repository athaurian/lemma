---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q149"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 39
question_label: "39"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 376 / book p. 362)"
rubric_files: []
has_diagram: false
---

## Problem

39. (Calculus required) Let $C[0, \pi]$ have the inner product
$$\langle f, g\rangle = \int_{0}^{\pi} f(x)g(x)\,dx$$
and let $f_n = \cos nx$ ($n = 0, 1, 2, \dots$). Show that if $k \neq l$, then $f_k$ and $f_l$ are orthogonal vectors.

## Hint

Use the product-to-sum identity $\cos A\cos B = \frac{1}{2}[\cos(A - B) + \cos(A + B)]$ and the fact that $\sin(m\pi) = 0$ for every integer $m$.

## Solution

For $k \neq l$,
$$\langle f_k, f_l\rangle = \int_{0}^{\pi} \cos(kx)\cos(lx)\,dx = \frac{1}{2}\int_{0}^{\pi} \cos((k - l)x)\,dx + \frac{1}{2}\int_{0}^{\pi} \cos((k + l)x)\,dx.$$
Since $k \neq l$, the integer $k - l$ is nonzero, so
$$\int_{0}^{\pi} \cos((k - l)x)\,dx = \left[\frac{\sin((k - l)x)}{k - l}\right]_{0}^{\pi} = \frac{\sin((k - l)\pi)}{k - l} = 0.$$
Also $k + l > 0$ because $k, l \ge 0$ are distinct, and
$$\int_{0}^{\pi} \cos((k + l)x)\,dx = \left[\frac{\sin((k + l)x)}{k + l}\right]_{0}^{\pi} = \frac{\sin((k + l)\pi)}{k + l} = 0.$$
Both integrals vanish, hence $\langle f_k, f_l\rangle = 0$ and $f_k$ and $f_l$ are orthogonal.

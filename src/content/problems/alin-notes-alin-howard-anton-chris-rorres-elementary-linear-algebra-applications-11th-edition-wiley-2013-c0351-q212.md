---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q212"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 42
question_label: "42"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q212.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 391 / book p. 377)"
rubric_files: []
has_diagram: false
---

## Problem

(Calculus required) Use Theorem 6.3.2(a) to express the following polynomials as linear combinations of the first three Legendre polynomials (see the Remark following Example 9).

(a) $1 + x + 4x^{2}$  (b) $2 - 7x^{2}$  (c) $4 + 3x$

## Hint

The first three Legendre polynomials are $\phi_{1} = 1$, $\phi_{2} = x$, $\phi_{3} = \frac{3x^{2} - 1}{2}$, orthogonal with respect to $\langle p, q\rangle = \int_{-1}^{1} p(x)q(x)\,dx$. Each coefficient is $\langle p, \phi_{i}\rangle / \langle\phi_{i}, \phi_{i}\rangle$.

## Solution

With $\langle p, q\rangle = \int_{-1}^{1} p(x)q(x)\,dx$ we have
$$\langle\phi_{1}, \phi_{1}\rangle = 2, \qquad \langle\phi_{2}, \phi_{2}\rangle = \int_{-1}^{1} x^{2}\,dx = \frac{2}{3}, \qquad \langle\phi_{3}, \phi_{3}\rangle = \int_{-1}^{1} \left(\frac{3x^{2} - 1}{2}\right)^{2} dx = \frac{2}{5}.$$

(a) For $p = 1 + x + 4x^{2}$: $\langle p, \phi_{1}\rangle = 2 + 0 + \frac{8}{3} = \frac{14}{3}$, $\langle p, \phi_{2}\rangle = \frac{2}{3}$, and $\langle p, \phi_{3}\rangle = 4 \cdot \frac{4}{15} = \frac{16}{15}$. Hence
$$1 + x + 4x^{2} = \frac{7}{3}\phi_{1} + \phi_{2} + \frac{8}{3}\phi_{3}.$$

(b) For $p = 2 - 7x^{2}$: $\langle p, \phi_{1}\rangle = 4 - \frac{14}{3} = -\frac{2}{3}$, $\langle p, \phi_{2}\rangle = 0$, and $\langle p, \phi_{3}\rangle = -7 \cdot \frac{4}{15} = -\frac{28}{15}$. Hence
$$2 - 7x^{2} = -\frac{1}{3}\phi_{1} - \frac{14}{3}\phi_{3}.$$

(c) For $p = 4 + 3x$: $\langle p, \phi_{1}\rangle = 8$, $\langle p, \phi_{2}\rangle = 2$, and $\langle p, \phi_{3}\rangle = 0$. Hence
$$4 + 3x = 4\phi_{1} + 3\phi_{2}.$$

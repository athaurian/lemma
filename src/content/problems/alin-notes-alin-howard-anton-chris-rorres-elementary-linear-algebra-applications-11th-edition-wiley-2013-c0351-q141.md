---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q141"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q141.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 376 / book p. 362)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Source figure is handled by the parent."
---

## Problem

31. (Calculus required) Let $C[0, 1]$ have the integral inner product
$$\langle p, q\rangle = \int_{0}^{1} p(x)q(x)\,dx$$
and let $p = p(x) = x$ and $q = q(x) = x^2$.

(a) Find $\langle p, q\rangle$.

(b) Find $\|p\|$ and $\|q\|$.

## Hint

Compute the integrals $\int_0^1 x\cdot x^2\,dx$, $\int_0^1 x^2\,dx$, and $\int_0^1 x^4\,dx$, and use $\|p\| = \sqrt{\langle p, p\rangle}$.

## Solution

(a)
$$\langle p, q\rangle = \int_{0}^{1} x\cdot x^2\,dx = \int_{0}^{1} x^3\,dx = \left[\frac{x^4}{4}\right]_{0}^{1} = \frac{1}{4}.$$

(b)
$$\|p\| = \sqrt{\int_{0}^{1} x^2\,dx} = \sqrt{\frac{1}{3}} = \frac{1}{\sqrt{3}}, \qquad \|q\| = \sqrt{\int_{0}^{1} x^4\,dx} = \sqrt{\frac{1}{5}} = \frac{1}{\sqrt{5}}.$$

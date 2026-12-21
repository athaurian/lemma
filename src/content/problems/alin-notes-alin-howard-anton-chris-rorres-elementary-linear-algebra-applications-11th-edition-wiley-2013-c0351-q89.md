---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q89"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.1, Exercise Set 6.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es61"
question_number: 39
question_label: "39"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q89.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 368 / book p. 354)"
rubric_files: []
has_diagram: false
---

## Problem

(Calculus required) In Exericses 39–40, use the inner product

$$\langle f, g \rangle = \int_{0}^{1} f(x)g(x)dx$$

on $C[0, 1]$ to compute $\langle f, g \rangle$.

$$f = \cos 2\pi x, \quad g = \sin 2\pi x$$

## Hint

Use the identity $\cos 2\pi x \sin 2\pi x = \frac{1}{2}\sin 4\pi x$ and integrate over a full period.

## Solution

$$\langle f, g \rangle = \int_{0}^{1} \cos(2\pi x)\sin(2\pi x)\,dx = \frac{1}{2}\int_{0}^{1} \sin(4\pi x)\,dx.$$

Since $\int \sin(4\pi x)\,dx = -\frac{\cos(4\pi x)}{4\pi}$,

$$\langle f, g \rangle = \frac{1}{2}\left[-\frac{\cos(4\pi x)}{4\pi}\right]_{0}^{1} = \frac{1}{2}\left(-\frac{1}{4\pi} + \frac{1}{4\pi}\right) = 0.$$

So $f$ and $g$ are orthogonal on $C[0, 1]$.

---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q32"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.6 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex66"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q32.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 413 / book p. 399)"
rubric_files: []
has_diagram: false
---

## Problem

7. Carry out the integrations indicated in Formulas (9a), (9b), and (9c).

Formulas (9a)-(9c) for $f(x) = x$ on $[0, 2\pi]$: $a_0 = \frac{1}{\pi}\int_0^{2\pi}f(x)\,dx$, $a_k = \frac{1}{\pi}\int_0^{2\pi}f(x)\cos kx\,dx$, $b_k = \frac{1}{\pi}\int_0^{2\pi}f(x)\sin kx\,dx$.

## Hint

Integrate by parts, using that $\sin kx$ and $\cos kx$ vanish appropriately at multiples of $2\pi$.

## Solution

(9a)
$$a_0 = \frac{1}{\pi}\int_0^{2\pi}x\,dx = \frac{1}{\pi}\cdot 2\pi^2 = 2\pi.$$
(9b) Integrating by parts,
$$\int_0^{2\pi}x\cos kx\,dx = \left[\frac{x\sin kx}{k} + \frac{\cos kx}{k^2}\right]_0^{2\pi} = \frac{1}{k^2} - \frac{1}{k^2} = 0,$$
so $a_k = 0$.
(9c) Again by parts,
$$\int_0^{2\pi}x\sin kx\,dx = \left[-\frac{x\cos kx}{k} + \frac{\sin kx}{k^2}\right]_0^{2\pi} = -\frac{2\pi}{k},$$
so $b_k = -\frac{2}{k}$.

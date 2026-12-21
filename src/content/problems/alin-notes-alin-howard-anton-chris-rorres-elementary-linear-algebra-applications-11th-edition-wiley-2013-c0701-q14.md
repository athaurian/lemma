---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.18 (A Least Squares Model for Human Hearing)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-ex1018"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 710 / book p. 696)"
rubric_files: []
has_diagram: false
---

## Problem

For the inner product
$$\langle \mathbf{u}, \mathbf{v} \rangle = \int_0^{2\pi} u(t)v(t)\,dt$$
show that

(a) $\|1\| = \sqrt{2\pi}$

(b) $\|\cos kt\| = \sqrt{\pi}$ for $k = 1, 2, \ldots$

(c) $\|\sin kt\| = \sqrt{\pi}$ for $k = 1, 2, \ldots$

## Hint

The norm comes from the inner product: $\|f\|^2 = \langle f, f\rangle = \int_0^{2\pi} f(t)^2\,dt$. Use the half-angle identities for the trigonometric cases.

## Solution

By definition $\|f\|^2 = \int_0^{2\pi} f(t)^2\,dt$.

(a) $\|1\|^2 = \int_0^{2\pi} 1\,dt = 2\pi$, so $\|1\| = \sqrt{2\pi}$.

(b) $\|\cos kt\|^2 = \int_0^{2\pi}\cos^2 kt\,dt = \int_0^{2\pi}\frac{1+\cos 2kt}{2}\,dt = \pi + 0 = \pi$, so $\|\cos kt\| = \sqrt{\pi}$.

(c) $\|\sin kt\|^2 = \int_0^{2\pi}\sin^2 kt\,dt = \int_0^{2\pi}\frac{1-\cos 2kt}{2}\,dt = \pi$, so $\|\sin kt\| = \sqrt{\pi}$.

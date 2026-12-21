---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.18 (A Least Squares Model for Human Hearing)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-ex1018"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 710 / book p. 696)"
rubric_files: []
has_diagram: false
---

## Problem

Show that the $2n+1$ functions
$$1,\ \cos t,\ \cos 2t,\ \ldots,\ \cos nt,\ \sin t,\ \sin 2t,\ \ldots,\ \sin nt$$
are orthogonal over the interval $[0, 2\pi]$ relative to the inner product $\langle \mathbf{u}, \mathbf{v} \rangle$ defined in Exercise 6.

## Hint

Compute the pairwise integrals: $\int_0^{2\pi}\cos kt\,dt = \int_0^{2\pi}\sin kt\,dt = 0$ for $k \ge 1$, and use the product-to-sum identities for the mixed products.

## Solution

The inner product is $\langle f, g\rangle = \int_0^{2\pi} f(t)g(t)\,dt$. We need every pairwise product with distinct functions to integrate to zero.

- $\langle 1, \cos kt\rangle = \int_0^{2\pi}\cos kt\,dt = 0$ and $\langle 1, \sin kt\rangle = \int_0^{2\pi}\sin kt\,dt = 0$ for $k \ge 1$.
- $\langle \cos kt, \cos mt\rangle = \frac{1}{2}\int_0^{2\pi}[\cos(k-m)t + \cos(k+m)t]\,dt = 0$ for $k \ne m$.
- $\langle \sin kt, \sin mt\rangle = \frac{1}{2}\int_0^{2\pi}[\cos(k-m)t - \cos(k+m)t]\,dt = 0$ for $k \ne m$.
- $\langle \cos kt, \sin mt\rangle = \frac{1}{2}\int_0^{2\pi}[\sin(m+k)t + \sin(m-k)t]\,dt = 0$.

Each integral is zero because $\int_0^{2\pi}\cos \ell t\,dt = \int_0^{2\pi}\sin \ell t\,dt = 0$ for every nonzero integer $\ell$. Hence the $2n+1$ functions are pairwise orthogonal.

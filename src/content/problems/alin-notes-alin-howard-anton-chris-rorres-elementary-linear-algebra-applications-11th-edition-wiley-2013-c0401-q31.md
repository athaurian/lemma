---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q31"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.6 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex66"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q31.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 413 / book p. 399)"
rubric_files: []
has_diagram: false
---

## Problem

6. Use the Gram-Schmidt process to obtain the orthonormal basis (5) from the basis (3).

Basis (3): $1, \cos x, \cos 2x, \dots, \cos nx, \sin x, \sin 2x, \dots, \sin nx$.

Orthonormal basis (5): $\frac{1}{\sqrt{2\pi}}, \frac{1}{\sqrt{\pi}}\cos x, \dots, \frac{1}{\sqrt{\pi}}\cos nx, \frac{1}{\sqrt{\pi}}\sin x, \dots, \frac{1}{\sqrt{\pi}}\sin nx$.

## Hint

Compute the norms and the pairwise inner products with $\langle f,g\rangle = \int_0^{2\pi}fg\,dx$. All the mixed products integrate to zero.

## Solution

With $\langle f,g\rangle = \int_0^{2\pi}fg\,dx$ we have
$$\|1\|^2 = 2\pi, \qquad \|\cos kx\|^2 = \pi, \qquad \|\sin kx\|^2 = \pi,$$
and every mixed inner product vanishes:
$$\int_0^{2\pi}\cos kx\,dx = \int_0^{2\pi}\sin kx\,dx = 0,$$
$$\int_0^{2\pi}\cos kx\cos jx\,dx = 0 \quad (j \neq k), \qquad \int_0^{2\pi}\sin kx\sin jx\,dx = 0 \quad (j \neq k),$$
$$\int_0^{2\pi}\cos kx\sin jx\,dx = 0 \quad \text{for all } k, j.$$
Each basis vector is already orthogonal to the earlier ones, so the Gram-Schmidt process reduces to normalization:
$$g_0 = \frac{1}{\sqrt{2\pi}}, \qquad g_k = \frac{\cos kx}{\sqrt{\pi}}, \qquad g_{n+k} = \frac{\sin kx}{\sqrt{\pi}}.$$
This is exactly basis (5).

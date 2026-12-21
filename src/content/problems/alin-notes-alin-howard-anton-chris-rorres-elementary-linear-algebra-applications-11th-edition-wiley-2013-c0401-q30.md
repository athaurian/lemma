---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q30"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.6 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex66"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q30.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 413 / book p. 399)"
rubric_files: []
has_diagram: false
---

## Problem

5. (a) Find the least squares approximation of $\sin \pi x$ over the interval $[-1, 1]$ by a polynomial of the form $a_0 + a_1x + a_2x^2$.
(b) Find the mean square error of the approximation.

## Hint

$\sin\pi x$ is odd on the symmetric interval $[-1,1]$, so the even basis functions contribute nothing. Compute $\langle \sin\pi x, x\rangle$ and the norms.

## Solution

(a) On $[-1,1]$, $\langle 1,x\rangle = \langle x,x^2\rangle = 0$, and $\sin\pi x$ is odd, so $\langle \sin\pi x, 1\rangle = \langle \sin\pi x, x^2\rangle = 0$. The normal equations reduce to
$$\frac{2}{3}a_1 = \langle \sin\pi x, x\rangle = \frac{2}{\pi},$$
together with $2a_0 + \frac{2}{3}a_2 = 0$ and $\frac{2}{3}a_0 + \frac{2}{5}a_2 = 0$, which force $a_0 = a_2 = 0$. Hence
$$g(x) = \frac{3}{\pi}x.$$
(b) Since $\int_{-1}^{1}\sin^2\pi x\,dx = 1$,
$$\text{MSE} = 1 - \langle \sin\pi x, g\rangle = 1 - \frac{3}{\pi}\cdot\frac{2}{\pi} = 1 - \frac{6}{\pi^2} \approx 0.392.$$

---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q36"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.6 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex66"
question_number: 11
question_label: "TF"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: ["False","True","True","False","True"]
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 413 / book p. 399)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(e) determine whether the statement is true or false, and justify your answer.

(a) If a function $f$ in $C[a,b]$ is approximated by the function $g$, then the mean square error is the same as the area between the graphs of $f(x)$ and $g(x)$ over the interval $[a,b]$.

(b) Given a finite-dimensional subspace $W$ of $C[a,b]$, the function $g = \operatorname{proj}_W f$ minimizes the mean square error.

(c) $\{1, \cos x, \sin x, \cos 2x, \sin 2x\}$ is an orthogonal subset of the vector space $C[0, 2\pi]$ with respect to the inner product $\langle \mathbf{f}, \mathbf{g}\rangle = \int_0^{2\pi} f(x)g(x)\,dx$.

(d) $\{1, \cos x, \sin x, \cos 2x, \sin 2x\}$ is an orthonormal subset of the vector space $C[0, 2\pi]$ with respect to the inner product $\langle \mathbf{f}, \mathbf{g}\rangle = \int_0^{2\pi} f(x)g(x)\,dx$.

(e) $\{1, \cos x, \sin x, \cos 2x, \sin 2x\}$ is a linearly independent subset of $C[0, 2\pi]$.

## Hint

The mean square error is the integral of the squared difference. An orthogonal set is orthonormal only if each vector has norm 1.

## Solution

(a) False. The mean square error is $\int_a^b (f-g)^2\,dx$, while the area between the graphs is $\int_a^b |f-g|\,dx$. These differ in general, for example $f-g = x$ on $[0,1]$ gives $1/3$ versus $1/2$.

(b) True. This is Theorem 6.6.1: the orthogonal projection minimizes $\|f-g\|^2$, which is the mean square error.

(c) True. All pairwise integrals vanish: $1$ is orthogonal to every $\cos kx$ and $\sin kx$, and $\cos kx$, $\sin jx$ are mutually orthogonal over a full period.

(d) False. The functions do not have norm 1: $\|1\| = \sqrt{2\pi}$ and $\|\cos kx\| = \|\sin kx\| = \sqrt{\pi}$.

(e) True. An orthogonal set of nonzero vectors is linearly independent.

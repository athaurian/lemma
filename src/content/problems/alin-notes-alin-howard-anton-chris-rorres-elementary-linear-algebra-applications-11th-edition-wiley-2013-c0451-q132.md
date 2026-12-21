---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q132"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex82"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 480 / book p. 466)"
rubric_files: []
has_diagram: false
---

## Problem

(Calculus required) Let $J : P_1 \to \mathbb{R}$ be the integration transformation $J(p) = \int_{-1}^{1} p(x)\,dx$. Determine whether $J$ is one-to-one. Justify your answer.

## Hint

A linear transformation into $\mathbb{R}$ from a space of dimension greater than one cannot be one-to-one. Find a nonzero polynomial with zero integral.

## Solution

$J$ is not one-to-one. The polynomial $p(x) = x$ is nonzero, but
$$J(x) = \int_{-1}^{1} x\,dx = \left[\frac{x^2}{2}\right]_{-1}^{1} = \frac{1}{2} - \frac{1}{2} = 0,$$
while $J(0) = 0$ as well. Hence $\ker(J)$ contains the nonzero polynomial $x$, so $\ker(J) \ne \{0\}$ and $J$ is not one-to-one. Equivalently, $P_1$ has dimension $2$ while the codomain $\mathbb{R}$ has dimension $1$, so the kernel must be nontrivial.

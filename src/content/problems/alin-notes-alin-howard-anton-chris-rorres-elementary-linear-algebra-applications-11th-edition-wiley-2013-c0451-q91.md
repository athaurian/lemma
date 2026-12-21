---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q91"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex81"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q91.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 471 / book p. 457)"
rubric_files: []
has_diagram: false
---

## Problem

25. (a) (Calculus required) Let $D : P_3 \to P_2$ be the differentiation transformation $D(p) = p'(x)$. What is the kernel of $D$?

(b) (Calculus required) Let $J : P_1 \to \mathbb{R}$ be the integration transformation $J(p) = \int_{-1}^{1} p(x)\,dx$. What is the kernel of $J$?

## Hint

A polynomial has derivative zero exactly when it is constant. Compute the integral of $a_0 + a_1 x$ on the symmetric interval $[-1, 1]$.

## Solution

(a) $p'(x) = 0$ exactly when $p$ is constant, so
$$\ker(D) = P_0 = \{c : c \in \mathbb{R}\} = \operatorname{span}\{1\}.$$

(b) For $p(x) = a_0 + a_1 x$,
$$J(p) = \int_{-1}^{1} (a_0 + a_1 x)\,dx = a_0 x + \frac{a_1}{2}x^2 \Big|_{-1}^{1} = 2a_0,$$
since the odd term $a_1 x$ integrates to zero. Hence $J(p) = 0$ exactly when $a_0 = 0$, that is
$$\ker(J) = \operatorname{span}\{x\}.$$

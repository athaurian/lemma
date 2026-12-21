---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q84"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex81"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q84.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 470 / book p. 456)"
rubric_files: []
has_diagram: false
---

## Problem

18. Let $V$ be the subspace of $C[0, 2\pi]$ spanned by the vectors $1$,
$\sin x$, and $\cos x$, and let $T : V \to \mathbb{R}^3$ be the evaluation transformation
at the sequence of points $0, \pi, 2\pi$. Find
(a) $T(1 + \sin x + \cos x)$
(b) $\ker(T)$
(c) $R(T)$

## Hint

Evaluate at the three points:
$$\sin 0 = \sin \pi = \sin 2\pi = 0, \qquad \cos 0 = \cos 2\pi = 1, \qquad \cos \pi = -1.$$

## Solution

For $f = a + b\sin x + c\cos x$,
$$T(f) = (f(0), f(\pi), f(2\pi)) = (a + c, a - c, a + c).$$

(a) $T(1 + \sin x + \cos x) = (1 + 1, 1 - 1, 1 + 1) = (2, 0, 2)$.

(b) $T(f) = (0,0,0)$ gives $a + c = 0$ and $a - c = 0$, hence $a = c = 0$, while $b$ is free. So $\ker(T) = \operatorname{span}\{\sin x\}$.

(c) The image consists of the vectors $(y_1, y_2, y_3)$ with $y_1 = y_3$, since $y_1 = a + c = y_3$ and $y_2 = a - c$ is arbitrary. So
$$R(T) = \{(y_1, y_2, y_3) : y_1 = y_3\},$$
a subspace of dimension $2$ with basis $\{(1,0,1), (0,1,0)\}$.

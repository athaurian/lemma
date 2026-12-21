---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q88"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.3 (Linear Independence)"
paper_slug: "alin-anton-11e-es43"
question_number: 88
question_label: "16"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 211)"
rubric_files: []
has_diagram: false
---

## Problem

By using appropriate identities, where required, determine which of the following sets of vectors in $F(-\infty, \infty)$ are linearly dependent.

(a) $6$, $3\sin^2 x$, $2\cos^2 x$

(b) $x$, $\cos x$

(c) $1$, $\sin x$, $\sin 2x$

(d) $\cos 2x$, $\sin^2 x$, $\cos^2 x$

(e) $(3 - x)^2$, $x^2 - 6x$, $5$

(f) $0$, $\cos^3 \pi x$, $\sin^5 3\pi x$

## Hint

A set in a space of dimension $n$ with more than $n$ vectors is dependent. Otherwise look for an identity relating the functions, or for the zero function.

## Solution

(a) Dependent: $3\sin^2 x + 2\cos^2 x = 2 + \sin^2 x$ and the three functions lie in the two-dimensional space $\operatorname{span}\{1, \sin^2 x\}$. Explicitly,
$$2(6) - \tfrac{8}{3}(3\sin^2 x) - 4(2\cos^2 x) = 0$$
after using $\cos^2 x = 1 - \sin^2 x$.

(b) Independent: neither function is a scalar multiple of the other.

(c) Independent: setting $a + b\sin x + c\sin 2x = 0$ at $x = 0$, $x = \pi/2$, and $x = \pi/4$ forces $a = b = c = 0$.

(d) Dependent: $\cos 2x = \cos^2 x - \sin^2 x$.

(e) Dependent: $(3 - x)^2 = x^2 - 6x + 9 = (x^2 - 6x) + \tfrac{9}{5}(5)$.

(f) Dependent: the set contains the zero function.

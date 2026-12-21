---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q92"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex81"
question_number: 26
question_label: "26"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 471 / book p. 457)"
rubric_files: []
has_diagram: false
---

## Problem

26. (Calculus required) Let $V = C[a, b]$ be the vector space of continuous functions on $[a, b]$, and let $T : V \to V$ be the transformation defined by
$$T(f) = 5f(x) + 3\int_{a}^{x} f(t)\,dt$$
Is $T$ a linear operator?

## Hint

Check the two linearity identities, using the additivity and homogeneity of the integral.

## Solution

Yes. For $f, g \in C[a, b]$ and a scalar $c$,
$$T(f + g) = 5(f + g)(x) + 3\int_a^x (f + g)(t)\,dt = \left(5f(x) + 3\int_a^x f(t)\,dt\right) + \left(5g(x) + 3\int_a^x g(t)\,dt\right) = T(f) + T(g),$$
and
$$T(cf) = 5cf(x) + 3\int_a^x cf(t)\,dt = c\left(5f(x) + 3\int_a^x f(t)\,dt\right) = cT(f).$$
Also $T(f)$ is continuous on $[a,b]$ whenever $f$ is, so $T$ maps $V$ into $V$. Hence $T$ is a linear operator on $V$.

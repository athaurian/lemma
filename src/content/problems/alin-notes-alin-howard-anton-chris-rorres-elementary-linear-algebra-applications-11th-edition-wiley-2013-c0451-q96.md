---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q96"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex81"
question_number: 30
question_label: "30"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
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

30. In each part, determine whether the mapping $T : P_n \to P_n$ is linear.
(a) $T(p(x)) = p(x + 1)$
(b) $T(p(x)) = p(x) + 1$

## Hint

In (a) the argument is only shifted, so the sum and scalar multiple of polynomials are shifted as well. In (b) test the zero polynomial.

## Solution

(a) Linear: $T(p + q) = (p + q)(x+1) = p(x+1) + q(x+1) = T(p) + T(q)$ and $T(cp) = (cp)(x+1) = c\,p(x+1) = cT(p)$.

(b) Not linear: $T$ sends the zero polynomial to the constant polynomial $1$, not to $0$. Equivalently, $T(2p) = 2p + 1 \ne 2p + 2 = 2T(p)$.

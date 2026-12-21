---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q109"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex82"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q109.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 478 / book p. 464)"
rubric_files: []
has_diagram: false
---

## Problem

Show that the linear transformation $T : P_2 \to P_2$ defined by $T(p(x)) = p(x + 1)$ is one-to-one. Do you think that this transformation is onto?

## Hint

Suppose $p(x + 1) = 0$ and substitute $t = x + 1$ to conclude $p(t) = 0$ for every $t$. For the onto question, ask whether every $q(x)$ equals some $p(x + 1)$.

## Solution

If $T(p) = 0$, then $p(x + 1) = 0$ as a polynomial in $x$. Replacing $x$ by $t - 1$ gives $p(t) = 0$ for every $t$, so $p$ is the zero polynomial. Hence $\ker(T) = \{0\}$ and $T$ is one-to-one.

$T$ is also onto. Given any $q(x)$ in $P_2$, let $p(x) = q(x - 1)$, which is again a polynomial of degree at most 2. Then $T(p) = p(x + 1) = q(x)$.

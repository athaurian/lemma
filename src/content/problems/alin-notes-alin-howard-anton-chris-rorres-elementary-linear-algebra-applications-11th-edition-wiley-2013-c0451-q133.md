---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q133"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex82"
question_number: 32
question_label: "32"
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

(Calculus required) Let $D : P_n \to P_{n-1}$ be the differentiation transformation $D(p(x)) = p'(x)$. Determine whether $D$ is onto, and justify your answer.

## Hint

Given $q$ in $P_{n-1}$, can you find a polynomial of degree at most $n$ whose derivative is $q$? Consider $\int_0^x q(t)\,dt$.

## Solution

$D$ is onto. Let $q(x) = b_0 + b_1x + \dots + b_{n-1}x^{n-1}$ be any polynomial in $P_{n-1}$ and set
$$p(x) = \int_0^x q(t)\,dt = b_0x + \frac{b_1}{2}x^2 + \dots + \frac{b_{n-1}}{n}x^n.$$
Then $p \in P_n$ (its constant term is $0$) and, by the Fundamental Theorem of Calculus, $D(p) = p'(x) = q(x)$. Hence every vector of $P_{n-1}$ is in the range of $D$.

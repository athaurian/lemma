---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q130"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex82"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 479 / book p. 465)"
rubric_files: []
has_diagram: false
---

## Problem

(Calculus required) The Fundamental Theorem of Calculus implies that integration and differentiation reverse the actions of each other. Define a transformation $D : P_n \to P_{n-1}$ by $D(p(x)) = p'(x)$, and define $J : P_{n-1} \to P_n$ by
$$J(p(x)) = \int_0^x p(t)\,dt.$$

(a) Show that $D$ and $J$ are linear transformations.

(b) Explain why $J$ is not the inverse transformation of $D$.

(c) Can the domains and/or codomains of $D$ and $J$ be restricted so they are inverse linear transformations?

## Hint

Use the linearity of the derivative and of the integral. For (b) compute $(J \circ D)(p)$ with the Fundamental Theorem of Calculus and test a nonzero constant. For (c) notice which polynomials are in the range of $J$.

## Solution

(a) For polynomials $p, q$ and scalars $a, b$:
$$D(ap + bq) = (ap + bq)' = ap' + bq' = aD(p) + bD(q),$$
$$J(ap + bq) = \int_0^x (ap(t) + bq(t))\,dt = a\int_0^x p(t)\,dt + b\int_0^x q(t)\,dt = aJ(p) + bJ(q).$$
Both are linear.

(b) By the Fundamental Theorem of Calculus, $(J \circ D)(p(x)) = \int_0^x p'(t)\,dt = p(x) - p(0)$. For a nonzero constant polynomial $p(x) = c$ this gives $0 \ne c$, so $J \circ D \ne I$ on $P_n$. Hence $J$ is not the inverse of $D$. Note that $D \circ J$ is the identity on $P_{n-1}$, so only one of the two inverse identities fails.

(c) Yes. The range of $J$ is the subspace $W = \{p \in P_n : p(0) = 0\}$. Restricted to $W$ as domain and codomain, $D : W \to P_{n-1}$ and $J : P_{n-1} \to W$ are inverse linear transformations: $D(J(q)) = q$ for all $q \in P_{n-1}$, and $J(D(p)) = p - p(0) = p$ for all $p \in W$.

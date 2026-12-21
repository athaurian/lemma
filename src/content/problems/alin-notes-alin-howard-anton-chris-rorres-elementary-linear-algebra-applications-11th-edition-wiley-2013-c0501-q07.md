---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es85"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-transformations"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 501 / book p. 487)"
rubric_files: []
has_diagram: false
---

## Problem

Complete the proof below by justifying each step.

Hypothesis: $A$ and $B$ are similar matrices.

Conclusion: $A$ and $B$ have the same characteristic polynomial.

Proof:
$$
\begin{aligned}
(1)\quad \det(\lambda I - B) &= \det(\lambda I - P^{-1}AP) \\
(2)\quad &= \det(\lambda P^{-1}P - P^{-1}AP) \\
(3)\quad &= \det(P^{-1}(\lambda I - A)P) \\
(4)\quad &= \det(P^{-1}) \det(\lambda I - A) \det(P) \\
(5)\quad &= \det(P^{-1}) \det(P) \det(\lambda I - A) \\
(6)\quad &= \det(\lambda I - A)
\end{aligned}
$$

## Hint

Use the similarity relation $B = P^{-1}AP$ and the identity $I = P^{-1}P$. Then apply multiplicativity of the determinant and the fact that $\det(P^{-1})\det(P) = \det(I) = 1$.

## Solution

(1) $B = P^{-1}AP$ by the definition of similarity.

(2) $I = P^{-1}P$, so $\lambda I = \lambda P^{-1}P$.

(3) Factor: $\lambda P^{-1}P - P^{-1}AP = P^{-1}(\lambda I - A)P$.

(4) The determinant is multiplicative, $\det(XYZ) = \det(X)\det(Y)\det(Z)$.

(5) The scalar factors $\det(P^{-1})$ and $\det(P)$ commute with $\det(\lambda I - A)$.

(6) $\det(P^{-1})\det(P) = \det(P^{-1}P) = \det(I) = 1$.

Thus similar matrices have equal characteristic polynomials. Equal characteristic polynomials mean equal eigenvalues.

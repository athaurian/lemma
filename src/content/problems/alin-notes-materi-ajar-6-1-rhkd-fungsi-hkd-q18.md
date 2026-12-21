---
id: "alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd-q18"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 6.1 Fungsi Hasil Kali Dalam"
paper_slug: "alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd"
question_number: 18
question_label: "Apakah fgs HKD di P3"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_1 RHKD Fungsi HKD.pdf (p. 51)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Item 1 is printed with coefficients a1..a4 and b1..b4, while the slide defines p and q with a0..a3 and b0..b3. The formula is transcribed verbatim."
---

## Problem

apakah fgs HKD di $P^3$

Untuk $\mathbf{p} = a_0 + a_1x + a_2x^2 + a_3x^3$ dan $\mathbf{q} = b_0 + b_1x + b_2x^2 + b_3x^3$:

1. $\langle \mathbf{a}, \mathbf{b} \rangle = a_1b_2 + a_2b_1 + a_3b_4 + a_4b_3$
2. $\langle \mathbf{a}, \mathbf{b} \rangle = \int_0^\infty p(x)q(x)\,dx$
3. $\langle \mathbf{a}, \mathbf{b} \rangle = \int_0^1 p(x)q(x)\,dx$
4. $\langle \mathbf{a}, \mathbf{b} \rangle = \int p(x)q(x)\,dx$

## Hint

Check the axioms in order. For each candidate ask first whether it even returns a real number, then test symmetry, and finally test positivity with a carefully chosen vector.

## Solution

1. Bukan hasil kali dalam. The form is symmetric, since swapping $\mathbf{a}$ and $\mathbf{b}$ only reorders the same four terms. But it is not positive definite: $\langle \mathbf{a}, \mathbf{a} \rangle = 2a_1a_2 + 2a_3a_4$. Taking $\mathbf{a} = (1, -1, 0, 0)$ gives $\langle \mathbf{a}, \mathbf{a} \rangle = -2 < 0$, so axiom 4 fails.
2. Bukan hasil kali dalam. The improper integral $\int_0^\infty p(x)q(x)\,dx$ need not converge. For $p = q = 1$ it is $\int_0^\infty 1\,dx$, which diverges, so the expression does not assign a real number to every pair of polynomials. It is not a function from $P^3 \times P^3$ to $R$.
3. Ya, hasil kali dalam. It is symmetric and bilinear because the integral of a sum is the sum of the integrals and constants factor out. Also $\langle \mathbf{p}, \mathbf{p} \rangle = \int_0^1 p(x)^2\,dx \ge 0$. If this integral is $0$, then $p(x)^2 = 0$ for all $x \in [0,1]$, since $p^2$ is continuous and nonnegative. A nonzero polynomial has only finitely many roots, so $p$ must be the zero polynomial. Hence axiom 4 holds.
4. Bukan hasil kali dalam. Without limits, $\int p(x)q(x)\,dx$ denotes an indefinite integral, that is, a family of antiderivatives differing by an additive constant. It is not a single real number, so it is not a function $P^3 \times P^3 \to R$.

Only item 3 is an inner product.

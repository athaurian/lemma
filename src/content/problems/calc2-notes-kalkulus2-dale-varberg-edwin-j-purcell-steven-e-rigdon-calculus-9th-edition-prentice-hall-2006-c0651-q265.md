---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q265"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Review and Preview Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-review-preview"
question_number: 265
question_label: "Review & Preview 27"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q265.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 683)"
rubric_files: []
has_diagram: false
---

## Problem

Without using the Second Fundamental Theorem of Calculus, evaluate
$$\int_{0}^{2\pi}\left[\sqrt{a^{2}-b^{2}}-\sqrt{a^{2}-c^{2}}\right]d\theta.$$

## Hint

The integrand is constant. Use the definition of the definite integral as a limit of Riemann sums.

## Solution

The integrand $K=\sqrt{a^{2}-b^{2}}-\sqrt{a^{2}-c^{2}}$ does not depend on $\theta$. For any partition of $[0,2\pi]$ and any choice of sample points, the Riemann sum is
$$\sum_{k=1}^{n}K\,\Delta\theta=K\sum_{k=1}^{n}\Delta\theta=2\pi K,$$
so by the definition of the definite integral as the limit of Riemann sums,
$$\int_{0}^{2\pi}\left[\sqrt{a^{2}-b^{2}}-\sqrt{a^{2}-c^{2}}\right]d\theta=2\pi\left(\sqrt{a^{2}-b^{2}}-\sqrt{a^{2}-c^{2}}\right).$$
No antiderivative is needed.

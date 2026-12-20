---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q062"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 50
question_label: "8.4 Exercise 50"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 455)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Formulate a comparison test for improper integrals with infinite integrands.

## Hint

Mirror the Comparison Test for infinite intervals, but with the singularity at an endpoint.

## Solution

Comparison Test for infinite integrands. Let $f$ and $g$ be continuous on $(a,b]$ with $0 \le f(x) \le g(x)$ there, and suppose both are unbounded as $x \to a^+$ (the endpoint where the integrand is infinite).

- If $\int_a^b g(x)\,dx$ converges, then $\int_a^b f(x)\,dx$ converges.
- If $\int_a^b f(x)\,dx$ diverges, then $\int_a^b g(x)\,dx$ diverges.

Reason: for each $t \in (a,b]$, $\int_t^b f \le \int_t^b g$. If the integrals of $g$ stay bounded as $t \to a^+$, those of $f$ are bounded and increasing, hence converge. If the integrals of $f$ become arbitrarily large, those of $g$ do too. If the singularity lies at an interior point $c$, apply the test separately on $(a,c]$ and $[c,b)$.
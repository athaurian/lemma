---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q011"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 3
question_label: "8.4 Concepts Review 3"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "short-answer"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 454)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

The improper integral $\int_0^4 (1/\sqrt{4-x})\,dx$ is defined by ____.

## Hint

The integrand blows up at the right endpoint $x = 4$, so approach that endpoint from the left.

## Solution

The integrand $1/\sqrt{4-x}$ is unbounded as $x \to 4^-$, so the integral is defined as the limit of proper integrals over $[0,b]$ as $b \to 4^-$:

$$\int_0^4 \frac{1}{\sqrt{4-x}}\,dx = \lim_{b \to 4^-} \int_0^b \frac{1}{\sqrt{4-x}}\,dx.$$

That is the missing definition. (It converges, since $\int_0^b (4-x)^{-1/2}\,dx = 2\sqrt{4} - 2\sqrt{4-b}$, which tends to $4$.)
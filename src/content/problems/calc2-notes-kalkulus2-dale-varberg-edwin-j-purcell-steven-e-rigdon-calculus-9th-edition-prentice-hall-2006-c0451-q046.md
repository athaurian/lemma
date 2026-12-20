---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q046"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 34
question_label: "8.4 Exercise 34"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 454)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Use integration by parts and the technique of Problem 33 to transform the improper integral $\int_0^1 \frac{dx}{\sqrt{x}(1+x)}$ into a proper integral.

## Hint

Apply the identity of Problem 33 to $\int_c^1$ and let $c \to 0^+$.

## Solution

Problem 33 shows, for $0 < c < 1$,

$$\int_c^1 \frac{dx}{\sqrt{x}(1+x)} = 1 - \frac{2\sqrt{c}}{1+c} + 2\int_c^1 \frac{\sqrt{x}\,dx}{(1+x)^2}.$$

Letting $c \to 0^+$:

$$\int_0^1 \frac{dx}{\sqrt{x}(1+x)} = \lim_{c\to0^+}\int_c^1 \frac{dx}{\sqrt{x}(1+x)} = 1 + 2\int_0^1 \frac{\sqrt{x}}{(1+x)^2}\,dx.$$

The right-hand side is a proper integral, since $\frac{\sqrt{x}}{(1+x)^2}$ is continuous on $[0,1]$.
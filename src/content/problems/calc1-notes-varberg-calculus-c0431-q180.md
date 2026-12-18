---
id: "calc1-notes-varberg-calculus-c0431-q180"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 180
question_label: "Problem Set 8.4 #46"
points: null
language: "en"
topics:
  - "definite-integrals"
difficulty: 1
question_format: "open"
correct_choice: null
verification: "self-derived"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 453)"
rubric_files: []
references: []
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

(Comparison Test) If $0\le f(x)\le g(x)$ on $[a,\infty)$, it can be shown that the convergence of $\displaystyle\int_a^{\infty} g(x)\,dx$ implies the convergence of $\displaystyle\int_a^{\infty} f(x)\,dx$, and the divergence of $\displaystyle\int_a^{\infty} f(x)\,dx$ implies the divergence of $\displaystyle\int_a^{\infty} g(x)\,dx$. Use this to show that

$$\int_1^{\infty}\frac{dx}{x^4(1+x^4)}$$

converges. Hint: On $[1,\infty)$, $1/[x^4(1+x^4)]\le 1/x^4$.

## Hint

Compare with $1/x^4$, whose integral over $[1,\infty)$ converges.

## Solution

For $x\ge1$, $1+x^4\ge1$, so

$$0\le \frac{1}{x^4(1+x^4)}\le \frac{1}{x^4}.$$

Since $\int_1^{\infty}x^{-4}dx=\dfrac13$ converges, the Comparison Test gives that $\int_1^{\infty}\dfrac{dx}{x^4(1+x^4)}$ converges as well.

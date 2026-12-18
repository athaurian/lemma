---
id: "calc1-notes-varberg-calculus-c0431-q126"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 126
question_label: "Problem Set 8.3 #35"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integral-applications"
difficulty: 3
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q126.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 448)"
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

The Pareto distribution is often used to model income distribution. Suppose that in some economy the income distribution does follow a Pareto distribution with $k=3$. Suppose that the mean income is \$20{,}000.

(a) Find $M$ and $C$.

(b) Find the variance $\sigma^2$.

(c) Find the fraction of income earners who earn more than \$100{,}000. (Note: This is the same as asking what is the probability that a randomly chosen person has an income of more than \$100{,}000.)

## Hint

Use $\mu=\dfrac{kM}{k-1}$ with $k=3$ and $\mu=20000$ to get $M$; then use the formulas from Problem 34.

## Solution

(a) $\mu=\dfrac{kM}{k-1}=\dfrac{3M}{2}=20000$, so $M=\boxed{\dfrac{40000}{3}}\approx 13333.33$. From Problem 34, $C=k=\boxed{3}$.

(b) $$\sigma^2=\frac{kM^2}{(k-2)(k-1)^2}=\frac{3M^2}{1\cdot 4}=\frac{3}{4}\left(\frac{40000}{3}\right)^2=\boxed{\frac{4\times 10^8}{3}}\approx 1.333\times 10^8.$$

(c) $$P(X>100000)=\int_{100000}^{\infty}\frac{3M^3}{x^4}dx=\left(\frac{M}{100000}\right)^3=\left(\frac{2}{15}\right)^3=\boxed{\frac{8}{3375}}\approx 0.00237.$$

About $0.24\%$ of earners earn more than \$100{,}000.

---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q235"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 6, Review and Preview Problems (Ch. 5 to Ch. 6)"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-preview"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q235.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 333)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 9-12, evaluate the expressions at the given values.

$$\left(1+\frac{h}{2}\right)^{2/h}; \quad h = 1, \frac{1}{5}, \frac{1}{10}, \frac{1}{50}, \frac{1}{100}$$

## Hint

Put $u = \frac{h}{2}$, so the expression becomes $(1+u)^{1/u}$, then substitute each value of $h$.

## Solution

With $u = \frac{h}{2}$ the expression is $(1+u)^{1/u}$, and the given values $h = 1, \frac{1}{5}, \frac{1}{10}, \frac{1}{50}, \frac{1}{100}$ correspond to $u = \frac{1}{2}, \frac{1}{10}, \frac{1}{20}, \frac{1}{100}, \frac{1}{200}$.

For $h = 1$: $(1.5)^{2} = 2.25$.

For $h = \frac{1}{5}$: $(1.1)^{10} = 2.5937424601$.

For $h = \frac{1}{10}$: $(1.05)^{20} \approx 2.65329771$.

For $h = \frac{1}{50}$: $(1.01)^{100} \approx 2.70481383$.

For $h = \frac{1}{100}$: $(1.005)^{200} \approx 2.71151712$.

The values approach $e \approx 2.71828183$ as $h \to 0$.

$$\boxed{2.25,\ 2.59374,\ 2.65330,\ 2.70481,\ 2.71152}$$

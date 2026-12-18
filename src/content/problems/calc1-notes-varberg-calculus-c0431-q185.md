---
id: "calc1-notes-varberg-calculus-c0431-q185"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 185
question_label: "Problem Set 8.4 #51"
points: null
language: "en"
topics:
  - "definite-integrals"
difficulty: 3
question_format: "open"
correct_choice: null
verification: "self-derived"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 453)"
rubric_files: []
references:
  - kind: example
    label: Example 2
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 450
    excerpt: EXAMPLE 2 Evaluate, if possible, SOLUTION 16 L0 16 16 4 x -1>4 dx = lim+ c x3>4 d t:0 L t:0 3 t t x -1>4 dx = lim+ = lim+ c t:0 Two Key Examples 4 32 32 - t3>4 d = 3 3 3 1 ■ 1 ■ EXAMPLE 3 Evaluate, if possible, L0 x dx. From Example 7 of Section 8.3, we learned that
  - kind: section
    label: Section 8.2
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 436
    excerpt: Section 8.2 Other Indeterminate Forms then ultimately the f-car travels about L times as fast as the g-car. It is therefore reasonable to say that, in the long run, it will travel about L times as far; that is, lim
  - kind: problem
    label: Problem 46
    id: calc1-notes-varberg-calculus-c0431-q180
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

(a) Use Example 2 of Section 8.2 to show that for any positive number $n$ there is a number $M$ such that

$$0<\frac{x^{n-1}}{e^x}\le\frac{1}{x^2}\quad\text{for } x\ge M.$$

(b) Use part (a) and Problem 46 to show that $\displaystyle\int_1^{\infty}x^{n-1}e^{-x}\,dx$ converges.

## Hint

(a) By Example 2 of Section 8.2, $x^{n+1}/e^x\to0$, so it is eventually at most 1. (b) Compare with $1/x^2$.

## Solution

(a) Example 2 of Section 8.2 states that $\lim_{x\to\infty}\dfrac{x^a}{e^x}=0$ for every $a>0$. Take $a=n+1$: there is $M$ such that $\dfrac{x^{n+1}}{e^x}\le1$ for $x\ge M$. Dividing by $x^2$ gives

$$0<\frac{x^{n-1}}{e^x}\le\frac{1}{x^2}\quad(x\ge M).$$

(b) Since $\int_M^{\infty}x^{-2}dx$ converges, the Comparison Test shows $\int_M^{\infty}x^{n-1}e^{-x}dx$ converges. Adding the finite piece over $[1,M]$,

$$\int_1^{\infty}x^{n-1}e^{-x}dx$$

converges.

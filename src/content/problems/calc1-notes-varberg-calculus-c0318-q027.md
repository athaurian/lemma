---
id: "calc1-notes-varberg-calculus-c0318-q027"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals - Problem Set 5.6 (Numerical Integration)"
paper_slug: "varberg-calculus-5-6"
question_number: 27
question_label: "27"
points: null
language: "en"
topics:
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0318-q027.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 322)"
rubric_files: []
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

23. Show that the Parabolic Rule gives the exact value of $\int_{-a}^{a} x^k\,dx$ provided that $k$ is odd.

## Hint

Show the integral is zero, then show the weighted sum in the Parabolic Rule cancels in symmetric pairs.

## Solution

If $k$ is odd, $x^k$ is an odd function, so by symmetry

$$\int_{-a}^{a} x^k\,dx = 0.$$

Now take any even $n$ and let $x_i = -a + ih$, $h = 2a/n$, so that $x_{n-i} = a - ih = -x_i$. The weights of the Parabolic Rule are symmetric, $w_i = w_{n-i}$ (with $w_0 = w_n = 1$, $w_i = 4$ for odd $i$ and $w_i = 2$ for even $i$). Hence

$$S_n = \frac{h}{3}\sum_{i=0}^{n} w_i x_i^k = \frac{h}{3}\sum_{i=0}^{n} w_i(-x_{n-i})^k = -\frac{h}{3}\sum_{i=0}^{n} w_{n-i} x_{n-i}^k = -S_n,$$

so $S_n = 0$, which equals the exact value.

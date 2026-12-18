---
id: "calc1-notes-varberg-calculus-c0318-q022"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals - Problem Set 5.6 (Numerical Integration)"
paper_slug: "varberg-calculus-5-6"
question_number: 22
question_label: "22"
points: null
language: "en"
topics:
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0318-q022.py"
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

18. Show that the Parabolic Rule is exact for any cubic polynomial in two different ways.

(a) By direct calculation.

(b) By showing that $E_n = 0$.

## Hint

For (a) use linearity and check the monomials, or compute with $n=2$. For (b) use the error formula from Theorem A.

## Solution

**(a) Direct calculation.** It is enough to check $n = 2$ on $[u,u+2h]$ for $f(x)=x^3$, since the rule is linear in $f$ and exact for $1, x, x^2$ by the previous problem. With $m = u+h$,

$$S_2 = \frac{h}{3}\left[u^3+4m^3+(u+2h)^3\right] = \frac{h}{3}\left[6u^3+18u^2h+24uh^2+12h^3\right] = 2h(u^3+3u^2h+4uh^2+2h^3),$$

while

$$\int_u^{u+2h} x^3\,dx = \frac{(u+2h)^4-u^4}{4} = 2hu^3+6u^2h^2+8uh^3+4h^4,$$

which is the same. A composite application over $n$ subintervals is exact on each pair, hence exact overall.

**(b) Error formula.** For a cubic, $f^{(4)}(x)=0$, so

$$E_n = -\frac{(b-a)^5}{180n^4}f^{(4)}(c) = 0.$$

Therefore the Parabolic Rule is exact for every cubic polynomial.

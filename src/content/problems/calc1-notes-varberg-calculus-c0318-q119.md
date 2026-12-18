---
id: "calc1-notes-varberg-calculus-c0318-q119"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals 5.7 - Sample Test Problems"
paper_slug: "varberg-calculus-5-7-sample-test"
question_number: 38
question_label: "38"
points: null
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0318-q119.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 326)"
rubric_files: []
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

38. Approximate $\int_0^4\frac{1}{1+2x}\,dx$ using the Parabolic Rule with $n=8$, and give an upper bound for the absolute value of the error.

## Hint

$f^{(4)}(x) = \frac{384}{(1+2x)^5}$, whose maximum on $[0,4]$ is $384$.

## Solution

With $h=\frac12$,

$$S_8 = \frac{h}{3}\left[f_0+f_8+4(f_1+f_3+f_5+f_7)+2(f_2+f_4+f_6)\right] = \boxed{\frac{4177}{3780}} \approx 1.10503.$$

$$|E_8| \le \frac{4^5}{180\cdot 8^4}\cdot 384 \approx \boxed{0.5333}.$$

The actual error is about $0.0064$.

---
id: "calc1-notes-varberg-calculus-c0318-q028"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals - Problem Set 5.6 (Numerical Integration)"
paper_slug: "varberg-calculus-5-6"
question_number: 28
question_label: "28"
points: null
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0318-q028.py"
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

24. It is interesting that a modified version of the Trapezoidal Rule turns out to be in general more accurate than the Parabolic Rule. This version says that

$$\int_a^b f(x)\,dx \approx T - \frac{\left[f'(b)-f'(a)\right]h^2}{12}$$

where $T$ is the standard trapezoidal estimate.

(a) Use this formula with $n = 8$ to estimate $\int_1^3 x^4\,dx$ and note its remarkable accuracy.

(b) Use this formula with $n = 12$ to estimate $\int_0^{\pi} \sin x\,dx$.

## Hint

Compute the ordinary trapezoidal estimate $T$, then subtract the endpoint-derivative correction.

## Solution

**(a)** With $n=8$, $h = 1/4$ and $T_8 \approx 48.94141$. Since $f'(x)=4x^3$, $f'(3)-f'(1) = 108-4 = 104$, so the correction is $104\cdot(1/4)^2/12 = 0.5416667$ and

$$\int_1^3 x^4\,dx \approx T_8 - \frac{104(1/4)^2}{12} \approx \boxed{48.39974},$$

against the exact value $48.40000$: the error is about $0.000260$ despite only eight subintervals.

**(b)** With $n=12$, $h = \pi/12$ and $T_{12} \approx 1.988564$. Since $f'(x)=\cos x$, $f'(\pi)-f'(0) = -2$, so the correction is $2h^2/12$ and

$$\int_0^{\pi} \sin x\,dx \approx T_{12} + \frac{2(\pi/12)^2}{12} \approx \boxed{1.999987},$$

against the exact value $2$ (error about $0.0000131$).

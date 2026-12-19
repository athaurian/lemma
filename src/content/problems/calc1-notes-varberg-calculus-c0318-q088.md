---
id: calc1-notes-varberg-calculus-c0318-q088
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Calculus Early Transcendentals 5.7 - Sample Test Problems
paper_slug: varberg-calculus-5-7-sample-test
question_number: 7
question_label: '7'
points: null
language: en
topics:
- definite-integrals
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0318-q088.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 324)
rubric_files: []
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes:
- The integrand is undefined at interior points, so the value 0 is formal; the improper integral diverges.
---

## Problem

7. $\int_0^{\pi}(x+1)\tan^2(3x^2+6x)\sec^2(3x^2+6x)\,dx$

## Hint

Let $u=3x^2+6x$; then $du=6(x+1)\,dx$.

## Solution

With $u=3x^2+6x$, $du=6(x+1)\,dx$, the integral becomes $\frac16\int \tan^2u\,\sec^2u\,du = \frac16\cdot\frac{\tan^3u}{3} = \frac{\tan^3u}{18}$.

The limits are $u=0$ at $x=0$ and $u=3\pi^2+6\pi$ at $x=\pi$. Since $3\pi^2+6\pi = \pi(3\pi+6)$ is an integer multiple of $\pi$, $\tan$ vanishes there, and the formal value is

$$\frac1{18}\left[\tan^3(3\pi^2+6\pi)-\tan^3 0\right] = \boxed{0}.$$

[Verification Note: the integrand has poles where $3x^2+6x=\frac{\pi}{2}+k\pi$, so strictly speaking the improper integral diverges; $0$ is the formal value obtained from the substitution.]

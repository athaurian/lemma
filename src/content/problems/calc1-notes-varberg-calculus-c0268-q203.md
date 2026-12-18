---
id: "calc1-notes-varberg-calculus-c0268-q203"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.4"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps54"
question_number: 34
question_label: "34"
language: "en"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q203.py"
has_illegible: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 304 / book p. 299)"
---

## Problem

Use the method of substitution to find the indefinite integral.

$$\int x^{-4}\sec^2\left(x^{-3}+1\right)\sqrt[5]{\tan\left(x^{-3}+1\right)}\,dx \quad \text{Hint: } D_x\tan x = \sec^2 x$$

## Hint

Let $u = x^{-3}+1$, so $du = -3x^{-4}\,dx$, and then let $v = \tan u$ with $dv = \sec^2 u\,du$ by the hint.

## Solution

With $u = x^{-3}+1$ we have $du = -3x^{-4}\,dx$, so $x^{-4}\,dx = -\frac{du}{3}$ and the integral becomes
$$-\frac{1}{3}\int \sec^2 u\,\sqrt[5]{\tan u}\,du.$$
Set $v = \tan u$. By the hint, $dv = \sec^2 u\,du$, so
$$-\frac{1}{3}\int v^{1/5}\,dv = -\frac{1}{3}\cdot\frac{5}{6}v^{6/5}+C = -\frac{5}{18}v^{6/5}+C.$$
Back-substituting $v = \tan u$ and $u = x^{-3}+1$,
$$\boxed{-\frac{5}{18}\tan^{6/5}\left(x^{-3}+1\right)+C}.$$

Check by differentiating: $\frac{d}{dx}\left[-\frac{5}{18}\tan^{6/5}u\right] = -\frac{5}{18}\cdot\frac{6}{5}\tan^{1/5}u\cdot\sec^2 u\cdot(-3x^{-4}) = x^{-4}\sec^2 u\,\tan^{1/5}u$, which is the integrand.

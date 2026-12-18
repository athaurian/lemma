---
id: "calc1-notes-varberg-calculus-c0431-q123"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 123
question_label: "Problem Set 8.3 #32"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integral-applications"
difficulty: 3
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q123.py"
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

A random variable $X$ has a **Weibull distribution** if it has probability density function

$$f(x)=\begin{cases}\dfrac{b}{u}\left(\dfrac{x}{u}\right)^{b-1}e^{-(x/u)^b}, & \text{if } x>0\\[2mm] 0, & \text{if } x\le 0\end{cases}$$

(a) Show that $\displaystyle\int_{-\infty}^{\infty}f(x)\,dx=1$. (Assume $b>1$.)

(b) If $u=3$ and $b=2$, find the mean $\mu$ and the variance $\sigma^2$.

(c) If the lifetime of a computer monitor is a random variable $X$ that has a Weibull distribution with $u=3$ and $b=2$ (where age is measured in years) find the probability that a monitor fails before two years.

## Hint

Substitute $w=(x/u)^b$ in the integral. For moments use $\int_0^\infty x^m f(x)dx=u^m\Gamma(1+m/b)$.

## Solution

(a) With $w=(x/u)^b$, $dw=\dfrac{b}{u}\left(\dfrac xu\right)^{b-1}dx$, so

$$\int_0^{\infty}f(x)dx=\int_0^{\infty}e^{-w}dw=\boxed{1}.$$

(b) $E(X^m)=u^m\Gamma\!\left(1+\dfrac{m}{b}\right)$, so with $u=3$, $b=2$:

$$\mu=3\Gamma\!\left(\tfrac32\right)=\boxed{\frac{3\sqrt\pi}{2}}\approx 2.659,$$

$$\sigma^2=9\left[\Gamma(2)-\Gamma\!\left(\tfrac32\right)^2\right]=\boxed{9\left(1-\frac{\pi}{4}\right)}\approx 1.931.$$

(c) $P(X<2)=\displaystyle\int_0^2 f(x)dx=1-e^{-(2/3)^2}=\boxed{1-e^{-4/9}}\approx 0.359$.

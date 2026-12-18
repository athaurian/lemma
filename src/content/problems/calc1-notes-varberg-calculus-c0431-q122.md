---
id: "calc1-notes-varberg-calculus-c0431-q122"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 122
question_label: "Problem Set 8.3 #31"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integral-applications"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q122.py"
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

A continuous random variable $X$ has a **uniform distribution** if it has a probability density function of the form

$$f(x)=\begin{cases}\dfrac{1}{b-a}, & \text{if } a<x<b\\[2mm] 0, & \text{if } x\le a \text{ or } x\ge b\end{cases}$$

(a) Show that $\displaystyle\int_{-\infty}^{\infty}f(x)\,dx=1$.

(b) Find the mean $\mu$ and variance $\sigma^2$ of the uniform distribution.

(c) If $a=0$ and $b=10$, find the probability that $X$ is less than 2.

## Hint

For (b) compute $\int_a^b x\,f(x)dx$ and $\int_a^b x^2f(x)dx-\mu^2$. For (c) integrate $f$ from 0 to 2.

## Solution

(a) $$\int_{-\infty}^{\infty}f(x)dx=\int_a^b\frac{dx}{b-a}=\frac{b-a}{b-a}=\boxed{1}.$$

(b) $$\mu=\int_a^b\frac{x\,dx}{b-a}=\frac{b^2-a^2}{2(b-a)}=\boxed{\frac{a+b}{2}}.$$

Also $E(X^2)=\int_a^b\dfrac{x^2dx}{b-a}=\dfrac{b^3-a^3}{3(b-a)}=\dfrac{a^2+ab+b^2}{3}$, so

$$\sigma^2=E(X^2)-\mu^2=\frac{a^2+ab+b^2}{3}-\frac{(a+b)^2}{4}=\boxed{\frac{(b-a)^2}{12}}.$$

(c) With $a=0$, $b=10$: $P(X<2)=\int_0^2\dfrac{dx}{10}=\dfrac{2}{10}=\boxed{\dfrac15}$.

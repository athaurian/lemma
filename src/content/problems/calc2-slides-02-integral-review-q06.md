---
id: "calc2-slides-02-integral-review-q06"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 02 Integral Review"
paper_slug: "calc2-slides-02-integral-review"
question_number: 6
question_label: "Example 1"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-02-integral-review-q06.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/1. Review Turunan dan Integral/02-Integral Review.pdf (p. 28)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Find the average value of the function defined by $f(x) = x\sin x^2$ on the interval $\left[0, \sqrt{\pi}\right]$. (See Figure 1.)

## Hint

The average value of $f$ on $[a, b]$ is $\frac{1}{b-a}\int_a^b f(x)\,dx$. Substitute $u = x^2$.

## Solution

The average value is

$$
\frac{1}{\sqrt{\pi} - 0}\int_0^{\sqrt{\pi}} x\sin x^2\,dx.
$$

To evaluate the integral, make the substitution $u = x^2$, so $du = 2x\,dx$. When $x = 0$, $u = 0$, and when $x = \sqrt{\pi}$, $u = \pi$. Thus

$$
\begin{aligned}
\frac{1}{\sqrt{\pi}}\int_0^{\sqrt{\pi}} x\sin x^2\,dx
&= \frac{1}{\sqrt{\pi}}\int_0^{\pi} \frac{1}{2}\sin u\,du \\
&= \frac{1}{2\sqrt{\pi}}\left[-\cos u\right]_0^{\pi} \\
&= \frac{1}{2\sqrt{\pi}}(1 + 1) = \frac{1}{\sqrt{\pi}}.
\end{aligned}
$$

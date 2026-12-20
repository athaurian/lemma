---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q220"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.8, Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ch05-st"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q220.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 332)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 18-23, write an expression involving integrals that represents the required concept. Refer to Figure 2.

The moments $M_x$ and $M_y$ of a homogeneous lamina with shape $R$, assuming that its density is $\delta$.

## Hint

The centroid of a thin vertical strip is at its midpoint. Sum $y\, dm$ and $x\, dm$ over the strips.

## Solution

A strip at $x$ has width $dx$, height $f(x) - g(x)$, mass $dm = \delta[f(x) - g(x)]\, dx$, and centroid at $\left(x, \frac{f(x) + g(x)}{2}\right)$. Therefore

$$dM_y = x\, dm = \delta x[f(x) - g(x)]\, dx, \qquad dM_x = \frac{f(x) + g(x)}{2}\, dm = \frac{\delta}{2}\left([f(x)]^2 - [g(x)]^2\right) dx.$$

Integrating over the region,

$$M_x = \frac{\delta}{2}\int_a^b \left([f(x)]^2 - [g(x)]^2\right) dx, \qquad M_y = \delta\int_a^b x[f(x) - g(x)]\, dx.$$

$$\boxed{M_x = \frac{\delta}{2}\int_a^b \left([f(x)]^2 - [g(x)]^2\right) dx, \quad M_y = \delta\int_a^b x[f(x) - g(x)]\, dx}$$

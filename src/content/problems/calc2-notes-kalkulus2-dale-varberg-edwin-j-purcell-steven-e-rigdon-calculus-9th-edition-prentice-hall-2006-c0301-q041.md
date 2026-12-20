---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q041"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.4, Problem Set 5.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps54"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q041.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 309)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 13-16, set up a definite integral that gives the arc length of the given curve. Approximate the integral using the Parabolic Rule with $n = 8$.

$x = t$, $y = \tan t$; $0 \le t \le \pi/4$

## Hint

The parameter is $x$ itself. Use $\frac{d}{dt}\tan t = \sec^2 t$ and apply the Parabolic Rule with $h = \pi/32$.

## Solution

Here $\frac{dx}{dt} = 1$ and $\frac{dy}{dt} = \sec^2 t$, so

$$L = \int_0^{\pi/4} \sqrt{1 + \sec^4 t}\,dt.$$

The Parabolic Rule with $n = 8$ uses $h = \frac{\pi/4}{8} = \frac{\pi}{32}$ and

$$S_8 = \frac{h}{3}\left[f_0 + 4f_1 + 2f_2 + 4f_3 + 2f_4 + 4f_5 + 2f_6 + 4f_7 + f_8\right],$$

where $f(t) = \sqrt{1 + \sec^4 t}$. Evaluating numerically,

$$S_8 \approx 1.278018.$$

A numerical evaluation of the integral gives $1.277978$, so the approximation is accurate to about $4\times 10^{-5}$.

\boxed{L = \int_0^{\pi/4} \sqrt{1 + \sec^4 t}\,dt \approx 1.278018}

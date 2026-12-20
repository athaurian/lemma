---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q040"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.4, Problem Set 5.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps54"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q040.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 309)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 13-16, set up a definite integral that gives the arc length of the given curve. Approximate the integral using the Parabolic Rule with $n = 8$.

$x = \sin t$, $y = \cos 2t$; $0 \le t \le \pi/2$

## Hint

Use the double-angle identity for $\sin 2t$ to simplify the integrand, then apply the Parabolic Rule with $h = \pi/16$.

## Solution

Here $\frac{dx}{dt} = \cos t$ and $\frac{dy}{dt} = -2\sin 2t$, so

$$L = \int_0^{\pi/2} \sqrt{\cos^2 t + 4\sin^2 2t}\,dt.$$

The Parabolic Rule with $n = 8$ uses $h = \frac{\pi/2}{8} = \frac{\pi}{16}$ and

$$S_8 = \frac{h}{3}\left[f_0 + 4f_1 + 2f_2 + 4f_3 + 2f_4 + 4f_5 + 2f_6 + 4f_7 + f_8\right],$$

where $f(t) = \sqrt{\cos^2 t + 4\sin^2 2t}$. Evaluating numerically,

$$S_8 \approx 2.324105.$$

A numerical evaluation of the integral gives $2.323392$, so the approximation is accurate to about $7\times 10^{-4}$.

\boxed{L = \int_0^{\pi/2} \sqrt{\cos^2 t + 4\sin^2 2t}\,dt \approx 2.324105}

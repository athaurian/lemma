---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q046"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.4, Problem Set 5.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps54"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q046.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 309)"
rubric_files: []
has_diagram: false
---

## Problem

Find the length of each curve.

(a) $y = \int_1^x \sqrt{u^3 - 1}\,du$, $1 \le x \le 2$

(b) $x = t - \sin t$, $y = 1 - \cos t$, $0 \le t \le 4\pi$

## Hint

In (a) use the Fundamental Theorem to get $y'$, then $1 + (y')^2$ simplifies. In (b) use the half-angle identity.

## Solution

(a) By the Fundamental Theorem of Calculus, $y' = \sqrt{x^3 - 1}$, so

$$1 + (y')^2 = 1 + x^3 - 1 = x^3$$

and

$$L = \int_1^2 x^{3/2}\,dx = \left[\frac{2}{5}x^{5/2}\right]_1^2 = \frac{2}{5}\left(4\sqrt{2} - 1\right) \approx 1.863.$$

(b) Here $\frac{dx}{dt} = 1 - \cos t$ and $\frac{dy}{dt} = \sin t$, so

$$\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2 = (1-\cos t)^2 + \sin^2 t = 2 - 2\cos t = 4\sin^2\frac{t}{2}.$$

Therefore

$$L = \int_0^{4\pi} 2\left|\sin\frac{t}{2}\right|dt = 4\int_0^{2\pi} |\sin u|\,du = 4\cdot 4 = 16,$$

where $u = t/2$.

\boxed{\text{(a) } \frac{2}{5}\left(4\sqrt{2} - 1\right) \approx 1.863 \qquad \text{(b) } 16}

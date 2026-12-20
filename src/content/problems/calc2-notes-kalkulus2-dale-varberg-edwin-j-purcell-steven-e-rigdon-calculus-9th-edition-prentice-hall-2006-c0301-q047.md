---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q047"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.4, Problem Set 5.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps54"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q047.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 309)"
rubric_files: []
has_diagram: false
---

## Problem

Find the length of each curve.

(a) $y = \int_{\pi/6}^x \sqrt{64\sin^2 u \cos^4 u - 1}\,du$, $\frac{\pi}{6} \le x \le \frac{\pi}{3}$

(b) $x = a\cos t + at\sin t$, $y = a\sin t - at\cos t$, $-1 \le t \le 1$

## Hint

In (a) apply the Fundamental Theorem, then recognize $64\sin^2 x\cos^4 x$ as a perfect square on the given interval. In (b) differentiate with the product rule.

## Solution

(a) By the Fundamental Theorem, $y' = \sqrt{64\sin^2 x\cos^4 x - 1}$, so

$$1 + (y')^2 = 64\sin^2 x\cos^4 x.$$

On $[\pi/6, \pi/3]$ both $\sin x$ and $\cos x$ are positive, hence

$$\sqrt{1 + (y')^2} = 8\sin x\cos^2 x.$$

Thus

$$L = \int_{\pi/6}^{\pi/3} 8\sin x\cos^2 x\,dx = \left[-\frac{8}{3}\cos^3 x\right]_{\pi/6}^{\pi/3} = \frac{8}{3}\left(\cos^3\frac{\pi}{6} - \cos^3\frac{\pi}{3}\right).$$

Since $\cos\frac{\pi}{6} = \frac{\sqrt{3}}{2}$ and $\cos\frac{\pi}{3} = \frac{1}{2}$,

$$L = \frac{8}{3}\left(\frac{3\sqrt{3}}{8} - \frac{1}{8}\right) = \frac{3\sqrt{3} - 1}{3} \approx 1.399.$$

(b) Differentiate with the product rule:

$$\frac{dx}{dt} = -a\sin t + a\sin t + at\cos t = at\cos t, \qquad \frac{dy}{dt} = a\cos t - a\cos t + at\sin t = at\sin t.$$

Hence the speed is $\sqrt{a^2t^2(\cos^2 t + \sin^2 t)} = a|t|$ and

$$L = \int_{-1}^{1} a|t|\,dt = a\left[\frac{t^2}{2}\right]_0^1 \cdot 2 = a.$$

\boxed{\text{(a) } \frac{3\sqrt{3} - 1}{3} \approx 1.399 \qquad \text{(b) } a}
